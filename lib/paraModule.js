// Builds a ModulePage config from a content/para/<slug>.json audience page, so the clinic-type
// pages share the module layout. Each body <h2> section becomes a feature row; its links to
// feature pages decide the pills, the module cards and the UI vignette shown beside it.
import { MODULES } from './modules';

const FEATURE = {
  'asistente-de-whatsapp': ['Asistente de WhatsApp', 'responde', 0],
  mensajes: ['Mensajes', 'responde', 3],
  agenda: ['Agenda', 'agenda', 1],
  'lista-de-espera': ['Lista de espera', 'agenda', 3],
  'hoy-y-pacientes': ['Hoy y Pacientes', 'agenda', 1],
  'tus-propios-formatos': ['Tus propios formatos', 'papeles', 0],
  'formatos-en-el-celular': ['Formatos en el celular', 'papeles', 1],
  autollenado: ['Autollenado', 'papeles', 2],
  'preparar-visitas': ['Preparar visitas', 'papeles', 3],
  'expedientes-sellados': ['Expedientes sellados', 'expedientes', 2],
  'equipo-y-roles': ['Equipo y roles', 'expedientes', 0],
};
const MOD_WHAT = {
  responde: 'El menú de WhatsApp y la bandeja de Mensajes.',
  agenda: 'Agenda sin empalmes y lista de espera.',
  papeles: 'Formatos que el paciente llena y firma en su celular.',
  expedientes: 'Expedientes firmados, bloqueados y sellados.',
  contigo: 'Tu propia página para que agenden en línea.',
};

const strip = (h) => h.replace(/\s*\(<a[^)]*<\/a>\)/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const firstSentences = (t, n = 2) => (t.match(/[^.!?]+[.!?]+/g) || [t]).slice(0, n).join('').trim();

function splitTitle(t) {
  if (t.includes(',')) {
    const i = t.indexOf(',');
    return [t.slice(0, i + 1), t.slice(i + 1).trim()];
  }
  const i = t.indexOf(' para ');
  if (i > 0) return [t.slice(0, i + 5), t.slice(i + 6)];
  return [t, ''];
}

export function paraToModule(page) {
  const path = `/para/${page.slug}/`;
  const parts = page.body.split(/<h2[^>]*>/).slice(1);
  const used = new Set();
  const feats = parts.filter((chunk) => /href="\/funciones\//.test(chunk)).map((chunk) => {
    const [h2, rest] = chunk.split('</h2>');
    const paras = (rest.match(/<p>[\s\S]*?<\/p>/g) || []).map(strip).filter(Boolean);
    const slugs = [...new Set([...rest.matchAll(/href="\/funciones\/([^/"]+)\/"/g)].map((x) => x[1]))].filter((s) => FEATURE[s]);
    slugs.forEach((s) => used.add(FEATURE[s][1]));
    const lead = FEATURE[slugs[0]] || FEATURE['asistente-de-whatsapp'];
    const vig = MODULES[lead[1]].feats[lead[2]];
    return {
      h: strip(h2),
      p: firstSentences(paras.join(' '), 2),
      pills: slugs.slice(0, 3).map((s) => FEATURE[s][0]),
      cards: vig.cards,
      shot: vig.shot,
    };
  });
  const order = ['responde', 'agenda', 'papeles', 'expedientes'];
  const modules = [...order.filter((k) => used.has(k)), 'contigo'].map((k) => {
    const m = MODULES[k];
    return [m.name, k === 'contigo' ? 'Contigo.dc.html' : m.path, m.icon, MOD_WHAT[k]];
  });
  return {
    path,
    name: page.label,
    crumb: ['Inicio', '/'],
    icon: 'users',
    h1: splitTitle(page.title.replace(/[.]$/, '')),
    lead: firstSentences(page.lead, 2),
    chips: [
      { icon: 'chat', tone: 'blue', small: 'WhatsApp · ahora', text: 'Hola, quisiera agendar una cita…' },
      { icon: 'clock', tone: 'coral', text: 'Por confirmar', badge: '3' },
      { icon: 'check', tone: 'green', small: 'Ficha de identificación', text: 'Lista' },
      { icon: 'lock', tone: 'blue', small: 'Registro 42', text: 'Firmado y bloqueado' },
    ],
    hero: { what: page.shot?.alt || `Kensa para ${page.label.toLowerCase()}`, frame: 'Buscar en el tablero: Agenda o Hoy', mockup: 'MacBook Pro + iPhone 17 Pro' },
    trust: ['Tu mismo número de WhatsApp', 'Tu equipo confirma cada cita', 'Formatos en el celular', 'Expedientes sellados'],
    featsTitle: ['Lo que cambia', 'en tu consulta'],
    feats,
    flow: [
      ['chat', 'El paciente pide su cita', 'Por WhatsApp, por tu página o con recepción. Tu equipo confirma.'],
      ['phone', 'Llena sus formatos antes', 'Desde su celular, escribiendo sus datos una vez.'],
      ['lock', 'La consulta queda firmada', 'El expediente se firma con cédula verificada, se bloquea y se sella.'],
    ],
    modules,
    proof: [
      ['Agenda una demostración', 'Te mostramos el flujo con datos de ejemplo de tu especialidad.', 'Agendar una demostración', '/contacto/?interes=demo'],
      ['Pruébalo 45 días en tu clínica', 'El modo de prueba usa datos de práctica: nada llega a pacientes reales hasta que activas.', 'Empezar mi prueba', '/contacto/?interes=prueba'],
      ['Abre una página de ejemplo', 'Así se ve la página de Kensa Contigo de una clínica.', 'Ver la página de ejemplo', 'https://www.holakensa.com/c/clinica-valle-norte/'],
    ],
    faqs: page.faqs || [
      ['¿Kensa agenda citas sin que nadie las revise?', 'No. Las solicitudes llegan a Por confirmar y tu equipo decide.'],
      ['¿Puedo usar mis propios formatos?', 'Sí. Sube un PDF, un escaneo o una foto y Kensa detecta los campos. Tu equipo los revisa antes de usarlos.'],
      ['¿Mis pacientes tienen que descargar algo?', 'No. Usan WhatsApp y el navegador de su celular.'],
      ['¿Cuánto cuesta?', 'Estándar cuesta $1,499 MXN al mes + IVA por consultorio o sucursal. No cobramos por usuario.'],
    ],
    related: [
      ['Kensa Contigo', 'Contigo.dc.html', 'browser'],
      ['Kensa Agenda', '/producto/agenda/', 'calendar'],
      ['Kensa Papeles', '/producto/papeles/', 'file'],
      ['Kensa Expedientes', '/producto/expedientes/', 'shield'],
    ],
  };
}
