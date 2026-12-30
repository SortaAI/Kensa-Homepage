// Imágenes para compartir (1200×630) de todo el sitio: páginas de content/seo/pages.json y guías del blog.
// Uso: node scripts/og/share.cjs [--azul] [--out carpeta]   (requiere Playwright y Chrome)
const { chromium } = require(process.env.QA_PLAYWRIGHT_PATH || 'playwright');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const R = path.resolve(__dirname, '../..');
const args = process.argv.slice(2);
const claro = !args.includes('--azul');
const OUT = args.includes('--out') ? path.resolve(args[args.indexOf('--out') + 1]) : path.join(R, 'public/og');
const pages = JSON.parse(fs.readFileSync(path.join(R, 'content/seo/pages.json')));
const icons = JSON.parse(fs.readFileSync(path.join(R, 'lib/resourceIcons.json')));

const ICONS = {
  mensaje: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5z"/>',
  cita: '<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M3 10h18M8 2.5v4M16 2.5v4M9 15.5l2.2 2 4-4"/>',
  ficha: '<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8zM14 2.5V8h5.5M8.5 13h7M8.5 17h5"/>',
  candado: '<rect x="4.5" y="10.5" width="15" height="11" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  listo: '<path d="M4.5 12.5l5 5 10-11"/>',
};
// Título en dos colores [oscuro, color] y tarjetas [icono, color, texto]: izquierda arriba, izquierda abajo, derecha arriba, derecha abajo.
const W = ['mensaje', 'azul'], C = ['cita', 'terracota'], F = ['ficha', 'terracota'], L = ['candado', 'verde'], T = ['reloj', 'terracota'], S = ['listo', 'verde'];
const CARDS = {
  '/': ['Del primer mensaje al', [[...W, '¿Hay cita?'], [...C, 'Cita lista'], [...F, 'Ficha llena'], [...L, 'Firmado']]],
  '/producto/responde/': ['Cada paciente', [[...W, '¿Hay cita?'], null, null, [...S, 'Respondido']]],
  '/producto/agenda/': ['Sin empalmes,', [[...C, 'Tu agenda'], null, null, [...T, 'Hueco libre']]],
  '/producto/formatos/': ['El paciente llena sus datos', [[...F, 'Su ficha'], null, null, [...S, 'Lista']]],
  '/producto/expedientes/': ['Expediente clínico electrónico', [[...F, 'Expediente'], null, null, [...L, 'Firmado']]],
  '/soluciones/recepcion-saturada-whatsapp/': ['Que tu recepción deje de', [[...W, '¿Horarios?'], null, null, [...W, '¿Precios?']]],
  '/soluciones/cancelaciones-de-ultimo-momento/': ['Un hueco', [[...T, 'Canceló'], null, null, [...C, 'Ocupado']]],
  '/soluciones/ya-uso-doctoralia/': ['Quédate en tu directorio y', [[...S, 'Directorio'], null, null, [...C, 'Tu página']]],
  '/soluciones/papeleo-en-cada-consulta/': ['Menos tabla y pluma,', [[...F, 'Formatos'], null, null, [...S, 'Listos']]],
  '/funciones/': ['Seis pasos.', [[...W, '¿Hay cita?'], null, null, [...L, 'Firmado']]],
  '/contigo/': ['Tu página para que', [[...S, 'Tu página'], null, null, [...C, 'Cita nueva']]],
  '/como-funciona/': ['Tu recepción hace', [[...W, 'WhatsApp'], null, null, [...F, 'Formatos']]],
  '/precios/': ['Todo Kensa.', [[...C, 'Agenda'], null, null, [...F, 'Formatos']]],
  '/seguridad/': ['Los datos de tus pacientes,', [[...F, 'Expediente'], null, null, [...L, 'Protegido']]],
  '/contacto/': ['Agenda una', [[...W, '¡Hola!'], null, null, [...C, 'Tu demo']]],
  '/quien-lo-hace/': ['Hecho del otro lado', [[...W, 'Recepción'], null, null, [...F, 'Formatos']]],
  '/funciones/asistente-de-whatsapp/': ['Tu clínica contesta por WhatsApp,', [[...W, '9:14 p.m.'], null, null, [...S, 'Respondido']]],
  '/funciones/mensajes/': ['Cada chat que necesita a una persona,', [[...W, 'Un chat'], null, null, [...S, 'Resuelto']]],
  '/funciones/agenda/': ['Agenda médica', [[...C, 'Tu agenda'], null, null, [...W, 'Aviso']]],
  '/funciones/lista-de-espera/': ['Una cancelación', [[...T, 'Canceló'], null, null, [...C, 'Ocupado']]],
  '/funciones/preparar-visitas/': ['Las visitas de mañana,', [[...C, 'Mañana'], null, null, [...S, 'Listas']]],
  '/funciones/biblioteca-de-documentos/': ['Formatos médicos', [[...F, 'Formatos'], null, null, [...S, 'Listos']]],
  '/funciones/tus-propios-formatos/': ['Tus formatos de siempre,', [[...F, 'En papel'], null, null, [...S, 'Digital']]],
  '/funciones/formatos-en-el-celular/': ['Del papel', [[...F, 'Su ficha'], null, null, [...S, 'Lista']]],
  '/funciones/autollenado/': ['Escribe sus datos', [[...F, 'Una ficha'], null, null, [...S, 'Todas']]],
  '/funciones/envios/': ['Manda los documentos', [[...F, 'Su ficha'], null, null, [...W, 'WhatsApp']]],
  '/funciones/firmar-y-bloquear/': ['Firma y el expediente', [[...F, 'Firma'], null, null, [...L, 'Bloqueado']]],
  '/funciones/expedientes-sellados/': ['Expedientes sellados,', [[...F, 'Expediente'], null, null, [...L, 'Sellado']]],
  '/funciones/hoy-y-pacientes/': ['Empieza el día', [[...C, 'Hoy'], null, null, [...T, 'Pendiente']]],
  '/funciones/equipo-y-roles/': ['Cada quien con', [[...S, 'Recepción'], null, null, [...L, 'Doctores']]],
  '/funciones/configuracion-guiada/': ['En marcha en días,', [[...T, 'Paso 1'], null, null, [...S, 'En marcha']]],
  '/recursos/': ['Ideas para tu clínica.', [[...F, 'Guías'], null, null, [...S, 'Formatos']]],
  '/privacidad/': ['Aviso de', [[...F, 'Aviso'], null, null, [...L, 'Tus datos']]],
  '/terminos/': ['Términos', [[...F, 'Términos'], null, null, null]],
  '/para/consultorios-medicos/': ['Software para', [[...C, 'Agenda'], null, null, [...F, 'Formatos']]],
  '/para/clinicas-dentales/': ['Software para consultorio dental', [[...C, 'Agenda'], null, null, [...F, 'Formatos']]],
  '/para/psicologos/': ['Agenda y formatos', [[...C, 'Agenda'], null, null, [...F, 'Formatos']]],
  '/para/pediatras/': ['Recepción para pediatras,', [[...C, 'Agenda'], null, null, [...F, 'Formatos']]],
  '/para/ginecologos/': ['Software para', [[...C, 'Agenda'], null, null, [...F, 'Formatos']]],
  '/para/dermatologos/': ['Recepción para dermatología,', [[...C, 'Agenda'], null, null, [...F, 'Formatos']]],
  '/para/fisioterapeutas/': ['Agenda y formatos', [[...C, 'Agenda'], null, null, [...F, 'Formatos']]],
  '/para/nutriologos/': ['Agenda y cuestionarios', [[...C, 'Agenda'], null, null, [...F, 'Formatos']]],
  '/para/clinicas-esteticas/': ['Agenda y consentimientos', [[...C, 'Agenda'], null, null, [...L, 'Firmado']]],
};
const SPOTS = ['left:32px;top:186px', 'left:32px;top:412px', 'right:32px;top:186px', 'right:32px;top:412px'];

const jobs = Object.entries(pages).map(([p, { og }]) => {
  if (!CARDS[p]) throw new Error(`Falta ${p} en CARDS`);
  const [start, chips] = CARDS[p];
  return { p, title: og, start, chips };
});
for (const f of fs.readdirSync(path.join(R, 'content/recursos')).sort()) {
  if (!f.endsWith('.json') || f.startsWith('_') || f === 'index.json') continue;
  const { slug, title } = JSON.parse(fs.readFileSync(path.join(R, 'content/recursos', f)));
  // El color cambia después de ":" o "?", o si no de ","; si el título no los tiene, a la mitad.
  const words = title.split(' ');
  const half = words.slice(0, Math.ceil(words.length / 2)).join(' ');
  const start = (title.match(/^.+?[:?](?= )/) || title.match(/^.+?[.,](?= )/) || [half])[0];
  jobs.push({ p: `/recursos/${slug}/`, title, start, chips: [null, null, null, null], art: icons.articles[slug] || icons.fallback });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await pg.goto(pathToFileURL(path.join(__dirname, 'share.html')).href, { waitUntil: 'networkidle' });
  const logo = pathToFileURL(path.join(R, `public/img/kensa-logo-${claro ? 'azul' : 'blanco'}.svg`)).href;
  for (const { p, title, start, chips, art } of jobs) {
    if (!title.startsWith(start)) throw new Error(`El título de ${p} cambió: "${title}"`);
    let html = chips.map((c, i) => (c ? `<div class="chip" style="${SPOTS[i]}"><i class="${c[1]}"><svg viewBox="0 0 24 24">${ICONS[c[0]]}</svg></i>${c[2]}</div>` : '')).join('');
    if (art) html = `<div class="chip art"><svg viewBox="0 0 24 24">${art.map((d) => `<path d="${d}"/>`).join('')}</svg></div><div class="chip guia">Guía</div>`;
    const problem = await pg.evaluate(async ({ start, rest, html, logo, claro }) => {
      document.body.className = claro ? 'claro' : '';
      const img = document.getElementById('logo');
      img.src = logo;
      await img.decode();
      document.getElementById('chips').innerHTML = html;
      const h = document.getElementById('h');
      h.innerHTML = '<span></span><span class="t"><span></span><span class="d">.</span></span>';
      // Que "NOM-004" y "$999 fundador" no se partan; " · " (precios) pasa a otra línea.
      const fill = (el, text) => el.append(...text.split(/(\S+-\S+|\$\S+ [^\s·]+|\+ \S+| · )/).map((w, i) => {
        if (w === ' · ') return document.createElement('br');
        if (i % 2 === 0) return w;
        const s = document.createElement('span');
        s.className = 'junto';
        s.textContent = w;
        return s;
      }));
      fill(h.children[0], start);
      fill(h.children[1].children[0], rest);
      if (rest.endsWith('?')) h.querySelector('.d').remove();
      await document.fonts.load('600 80px Poppins');
      await document.fonts.load('500 25px Poppins');
      await document.fonts.ready;
      if (!document.fonts.check('600 80px Poppins')) return 'no cargó Poppins';
      let size = 104;
      do h.style.fontSize = `${size}px`; while ((h.scrollWidth > 590 || h.offsetHeight > 440) && (size -= 1) > 44);
      if (h.scrollWidth > 590 || h.offsetHeight > 440) return 'el título no cabe';
      const cut = [...document.querySelectorAll('.chip')].map((c) => c.getBoundingClientRect()).some((r) => r.right > 285 && r.left < 915);
      return cut ? 'una tarjeta entra al recorte cuadrado' : '';
    }, { start, rest: title.slice(start.length).trim().replace(/\.$/, ''), html, logo, claro });
    if (problem) throw new Error(`${p}: ${problem}`);
    const key = p.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'inicio';
    await pg.screenshot({ path: path.join(OUT, `${key}.jpg`), type: 'jpeg', quality: 90 });
  }
  await b.close();
  console.log(`${jobs.length} imágenes en ${OUT}`);
})().catch((e) => { console.error(e.message); process.exit(1); });
