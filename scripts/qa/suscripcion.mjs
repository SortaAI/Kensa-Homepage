// Tests /api/suscribir/ against a pretend Resend. Build first: VERCEL=1 npx next build
// Then: node scripts/qa/suscripcion.mjs
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';

const PORT = 4631;
const MOCK = 4632;
const mock = path.resolve('scripts/qa/suscripcion-mock.cjs');
const server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', PORT], {
  env: { ...process.env, VERCEL: '1', NODE_OPTIONS: `--require ${mock}`, MOCK_PORT: MOCK, RESEND_MARKETING_API_KEY: 'prueba' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let log = '';
server.stdout.on('data', (d) => (log += d));
server.stderr.on('data', (d) => (log += d));

let ip = 0;
const post = async (datos, { from = `10.0.0.${++ip}`, type = 'application/json' } = {}) => {
  const res = await fetch(`http://localhost:${PORT}/api/suscribir/`, {
    method: 'POST',
    headers: { 'content-type': type, 'x-forwarded-for': from },
    body: typeof datos === 'string' ? datos : JSON.stringify(datos),
  });
  return { status: res.status, ...(await res.json()) };
};
const guardados = async (ruta = '') => (await fetch(`http://localhost:${MOCK}/${ruta}`)).json();
const ok = { email: 'Ana@Clinica.mx ', rol: 'consultorio', consentimiento: true, origen: 'ficha-identificacion-paciente' };

try {
  for (let i = 0; ; i++) {
    try { await fetch(`http://localhost:${PORT}/`); break; } catch { if (i > 60) throw new Error(`no server\n${log}`); await new Promise((r) => setTimeout(r, 500)); }
  }

  assert.equal((await post(ok)).status, 200);
  let [c] = await guardados();
  assert.equal(c.email, 'ana@clinica.mx');
  assert.equal(c.segments.length, 2);
  assert.equal(c.topics[0].subscription, 'opt_in');
  assert.equal(c.properties.rol, 'consultorio');
  assert.equal(c.properties.origen, 'ficha-identificacion-paciente');
  assert.ok(Date.parse(c.properties.consentimiento_at));
  assert.ok(c.properties.aviso_version);

  // Again, after unsubscribing and with another role: same contact, back in, out of Consultorios.
  await guardados('baja');
  assert.equal((await post({ ...ok, rol: 'estudiante', origen: 'agenda-citas-medicas-excel' })).status, 200);
  assert.equal((await post({ ...ok, rol: 'estudiante' })).status, 200);
  let todos = await guardados();
  assert.equal(todos.length, 1);
  assert.equal(todos[0].unsubscribed, false);
  assert.equal(todos[0].segments.length, 1);
  assert.equal(todos[0].properties.rol, 'estudiante');
  assert.equal((await post(ok)).status, 200);
  assert.equal((await guardados())[0].segments.length, 2);

  // Rejected, nothing saved.
  for (const [cambio, status, campo] of [
    [{ email: 'ana@' }, 400, 'email'],
    [{ email: 'a@no-existe.mx' }, 400, 'email'],
    [{ email: 'a@nulo.mx' }, 400, 'email'],
    [{ email: ['a@b.mx'] }, 400, 'email'],
    [{ rol: 'toString' }, 400, 'rol'],
    [{ consentimiento: undefined }, 400, 'consentimiento'],
    [{ consentimiento: 'true' }, 400, 'consentimiento'],
    [{ origen: 'constructor' }, 400, undefined],
    [{ email: 'falla@clinica.mx' }, 502, undefined],
  ]) {
    const r = await post({ ...ok, email: 'otra@clinica.mx', ...cambio });
    assert.deepEqual([r.status, r.campo, r.ok], [status, campo, false], JSON.stringify(cambio));
  }
  assert.equal((await post('{mal')).status, 400);
  assert.equal((await post('null')).status, 400);
  assert.equal((await post('x'.repeat(3000))).status, 413);
  assert.equal((await post(ok, { type: 'text/plain' })).status, 415);
  assert.deepEqual(await post({ ...ok, email: 'bot@clinica.mx', _gotcha: 'x' }), { status: 200, ok: true });
  assert.equal((await guardados()).length, 1);

  assert.equal((await post({ ...ok, email: 'b@dns-caido.mx', rol: 'otro' })).status, 200);
  assert.equal((await guardados()).length, 2);

  const seguidos = [];
  for (let i = 0; i < 6; i++) seguidos.push((await post(ok, { from: '10.9.9.9' })).status);
  assert.deepEqual(seguidos, [200, 200, 200, 200, 200, 429]);

  assert.ok(log.includes('[suscribir]'));
  assert.ok(!log.includes('clinica.mx'), 'an address reached the logs');
  console.log('suscripcion: ok');
} finally {
  server.kill();
}
