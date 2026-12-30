// POST /api/suscribir/ saves a newsletter signup as a Resend contact. Only Vercel builds
// include this file (pageExtensions in next.config.mjs): a static export can't run it.
import { resolveMx } from 'node:dns/promises';
import { AVISO_VERSION, GUIAS_SUSCRIPCION, ROLES, SUSCRIPCION_ACTIVA, esCorreo } from '@/lib/suscripcion';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Created in the Resend dashboard, team "Kensa". These ids aren't secret.
const SEGMENTO_FORMATOS = '43224698-7bd9-46e9-aeb1-77f6f6a24065';
const SEGMENTO_CONSULTORIOS = '0a0d4429-a9ab-4ad1-9635-e023c6201378';
const TEMA = '958b513b-06eb-4653-99ca-5f4248ffbbec'; // "Formatos y consejos": off unless opted in

const json = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const fallo = (status, error, campo) => json(status, { ok: false, error, ...(campo ? { campo } : {}) });

// 5 attempts per address in 10 minutes. Each server instance keeps its own count, so this is
// the first line only; the firewall rule in Vercel counts across instances.
const VENTANA = 10 * 60 * 1000;
const intentos = new Map();
function demasiados(ip) {
  const ahora = Date.now();
  if (intentos.size > 5000) intentos.clear();
  const previos = (intentos.get(ip) || []).filter((t) => ahora - t < VENTANA);
  previos.push(ahora);
  intentos.set(ip, previos);
  return previos.length > 5;
}

// False only when the domain surely can't get mail; if DNS is slow or down, accept.
async function recibeCorreo(dominio) {
  try {
    const mx = await Promise.race([
      resolveMx(dominio),
      new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 2500)),
    ]);
    return mx.some((r) => r.exchange && r.exchange !== '.');
  } catch (e) {
    return !['ENOTFOUND', 'ENODATA'].includes(e.code);
  }
}

async function resend(method, path, body, aceptar = []) {
  const res = await fetch(`https://api.resend.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${process.env.RESEND_MARKETING_API_KEY}`, 'Content-Type': 'application/json' },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok && !aceptar.includes(res.status)) {
    const detalle = await res.json().catch(() => ({}));
    // Resend's error name only: its message can repeat the visitor's address.
    throw new Error(`${method} ${path.replace(/^\/contacts\/[^/]+/, '/contacts/:id')} ${res.status} ${detalle.name || ''}`);
  }
  return { status: res.status, data: await res.json().catch(() => ({})) };
}

async function guardar(email, rol, origen) {
  const properties = { rol, origen, consentimiento_at: new Date().toISOString(), aviso_version: AVISO_VERSION };
  const topics = [{ id: TEMA, subscription: 'opt_in' }];
  const segmentos = rol === 'consultorio' ? [SEGMENTO_FORMATOS, SEGMENTO_CONSULTORIOS] : [SEGMENTO_FORMATOS];

  const actual = await resend('GET', `/contacts/${encodeURIComponent(email)}`, null, [404]);
  if (actual.status === 404) {
    await resend('POST', '/contacts', {
      email,
      unsubscribed: false,
      properties,
      segments: segmentos.map((id) => ({ id })),
      topics,
    });
    return;
  }
  // The box was ticked again, so someone who had unsubscribed is back in.
  const id = actual.data.id;
  await resend('PATCH', `/contacts/${id}`, { unsubscribed: false, properties });
  for (const s of segmentos) await resend('POST', `/contacts/${id}/segments/${s}`);
  if (rol !== 'consultorio') await resend('DELETE', `/contacts/${id}/segments/${SEGMENTO_CONSULTORIOS}`, null, [404]);
  await resend('PATCH', `/contacts/${id}/topics`, topics);
}

export async function POST(req) {
  if (!SUSCRIPCION_ACTIVA) return fallo(404, 'Esta página no existe.');
  // JSON only: browsers then block forms on other sites from posting here.
  if (!(req.headers.get('content-type') || '').startsWith('application/json')) return fallo(415, 'Solicitud no válida.');

  let datos;
  try {
    const texto = await req.text();
    if (texto.length > 2000) return fallo(413, 'Solicitud no válida.');
    datos = JSON.parse(texto);
  } catch {
    return fallo(400, 'Solicitud no válida.');
  }
  if (!datos || typeof datos !== 'object') return fallo(400, 'Solicitud no válida.');

  if (demasiados((req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'sin-ip')) {
    return fallo(429, 'Hiciste varios intentos seguidos. Espera unos minutos y vuelve a intentarlo.');
  }
  // Hidden field that only bots fill: answer as if it had worked, save nothing.
  if (datos._gotcha) return json(200, { ok: true });

  const email = typeof datos.email === 'string' ? datos.email.trim().toLowerCase() : '';
  if (!esCorreo(email)) return fallo(400, 'Escribe un correo válido, como nombre@correo.com.', 'email');
  if (!ROLES.some(([id]) => id === datos.rol)) return fallo(400, 'Elige para qué lo usas.', 'rol');
  if (datos.consentimiento !== true) return fallo(400, 'Marca la casilla para poder escribirte.', 'consentimiento');
  if (!Object.hasOwn(GUIAS_SUSCRIPCION, String(datos.origen))) return fallo(400, 'Solicitud no válida.');
  if (!(await recibeCorreo(email.split('@')[1]))) {
    return fallo(400, 'Ese correo no parece recibir mensajes. Revisa lo que va después de la @.', 'email');
  }

  try {
    if (!process.env.RESEND_MARKETING_API_KEY) throw new Error('RESEND_MARKETING_API_KEY is missing');
    await guardar(email, datos.rol, datos.origen);
  } catch (e) {
    console.error('[suscribir]', e.message);
    return fallo(502, 'No pudimos guardar tu correo. Inténtalo de nuevo en unos minutos.');
  }
  return json(200, { ok: true });
}
