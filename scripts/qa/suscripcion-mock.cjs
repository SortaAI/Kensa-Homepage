// Preloaded by suscripcion.mjs: a pretend Resend and DNS, so the test touches no real account.
const dns = require('node:dns/promises');
const http = require('node:http');
dns.resolveMx = async (d) => {
  if (d === 'no-existe.mx') throw Object.assign(new Error('x'), { code: 'ENOTFOUND' });
  if (d === 'nulo.mx') return [{ exchange: '', priority: 0 }];
  if (d === 'dns-caido.mx') throw Object.assign(new Error('x'), { code: 'ESERVFAIL' });
  return [{ exchange: 'mx.' + d, priority: 1 }];
};
require('node:module').syncBuiltinESMExports();
const contactos = new Map();
const real = globalThis.fetch;
const r = (status, body) => new Response(JSON.stringify(body), { status });
const mock = async (url, o = {}) => {
  if (!String(url).startsWith('https://api.resend.com/')) return real(url, o);
  const [, , ref, que, seg] = new URL(url).pathname.split('/').map(decodeURIComponent);
  const b = o.body ? JSON.parse(o.body) : null;
  if (o.headers.Authorization !== 'Bearer prueba') return r(401, { name: 'invalid_api_key' });
  if (o.method === 'POST' && !ref) {
    if (b.email.startsWith('falla')) return r(500, { name: 'internal_server_error', message: b.email });
    const c = { id: 'id-' + contactos.size, ...b, segments: b.segments.map((s) => s.id), altas: 1 };
    contactos.set(b.email, c);
    return r(201, { id: c.id });
  }
  const c = contactos.get(ref) || [...contactos.values()].find((x) => x.id === ref);
  if (!c) return r(404, { name: 'not_found' });
  if (o.method === 'GET') return r(200, c);
  if (que === 'topics') { if (!Array.isArray(b)) return r(422, {}); c.topics = b; }
  else if (que === 'segments' && o.method === 'POST') { if (!c.segments.includes(seg)) c.segments.push(seg); }
  else if (que === 'segments') { if (!c.segments.includes(seg)) return r(404, {}); c.segments = c.segments.filter((s) => s !== seg); }
  else Object.assign(c, b);
  return r(200, { id: c.id });
};
// Next wraps fetch when it starts; keep the pretend one underneath.
globalThis.fetch = mock;
if (process.env.MOCK_PORT) {
  const s = http.createServer((q, a) => {
    if (q.url === '/baja') for (const c of contactos.values()) c.unsubscribed = true;
    a.end(JSON.stringify([...contactos.values()]));
  });
  s.on('error', () => {});
  s.listen(Number(process.env.MOCK_PORT));
  s.unref();
}
