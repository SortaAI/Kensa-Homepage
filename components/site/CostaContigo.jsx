import CostaShell from './CostaShell';
import ShotSlot, { SHOT_SLOT_CSS } from './ShotSlot';
import { G } from '@/lib/gradients';
import { whatsapp } from '@/lib/contact';
import { FAQ_CONTIGO } from '@/lib/faqs';

// /contigo/: Kensa Contigo, the part of Kensa that patients see (the clinic's public booking
// page and the review ask after a visit). Each section follows the same order: the moment
// that starts it, what Kensa does on its own, what the clinic ends up with, and a proof the
// visitor can check without trusting us. Image spots are ShotSlots until the overhaul's
// images exist.
export const DEMO_PAGE = 'https://www.holakensa.com/c/clinica-valle-norte/';

const CSS = `
.kn-ct-hero .kn-slot{background:none;border-radius:0;border-width:0 0 0 1.5px}
.kn-ct-hero{display:grid;grid-template-columns:minmax(0,1fr);gap:40px;align-items:center}
@media (min-width:960px){.kn-ct-hero{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr)}}
.kn-ct-ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.kn-ct-ghost{display:inline-flex;align-items:center;gap:8px;border:1px solid #D6CBC4;background:#FFFFFF;color:#0E2A3B;text-decoration:none;font-size:15px;font-weight:500;padding:12px 20px;border-radius:999px}
.kn-ct-ghost:hover{background:#F2E9E5;border-color:#0E2A3B}
.kn-ct-sec{display:grid;grid-template-columns:minmax(0,1fr);gap:32px 64px;align-items:center;padding-top:104px}
@media (min-width:900px){.kn-ct-sec{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.kn-ct-sec.is-flip > :first-child{order:2}}
.kn-ct-sec h2{margin:0;font-size:clamp(28px,3.2vw,40px);line-height:1.1;letter-spacing:-0.03em;font-weight:600;text-wrap:balance}
.kn-ct-sec p{line-height:1.7;color:#33495A;max-width:34em}
.kn-ct-list{list-style:none;margin:24px 0 0;padding:0}
.kn-ct-list li{text-wrap:pretty;border-top:1px solid #E8DFDA;padding:14px 0;line-height:1.6;color:#33495A}
.kn-ct-list li b{display:block;color:#0E2A3B;font-weight:600}
.kn-ct-note{font-size:14px;color:#4B5D69;border-left:2px solid #E0987A;padding-left:14px;margin-top:20px}
.kn-ct-proof{list-style:none;margin:32px 0 0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:0 40px}
@media (min-width:860px){.kn-ct-proof{grid-template-columns:repeat(3,minmax(0,1fr))}}
.kn-ct-proof li{border-top:1px solid #DCCFC7;padding:20px 0 24px}
.kn-ct-proof h3{margin:0;font-size:19px;line-height:1.3;font-weight:600;color:#0E2A3B;text-wrap:balance}
.kn-ct-proof p{margin:10px 0 12px;line-height:1.65;color:#33495A}
.kn-ct-proof a{color:#18648A;font-weight:500;text-underline-offset:3px}
`;

function Section({ id, title, children, slot, flip }) {
  return (
    <section id={id} className={flip ? 'wrap kn-ct-sec is-flip' : 'wrap kn-ct-sec'} aria-labelledby={`${id}-t`}>
      <div>
        <h2 id={`${id}-t`}>{title}</h2>
        {children}
      </div>
      <div>{slot}</div>
    </section>
  );
}

export default function CostaContigo() {
  return (
    <CostaShell>
      <style dangerouslySetInnerHTML={{ __html: CSS + SHOT_SLOT_CSS }} />
      <section className="wrap" style={{ paddingTop: '72px' }}>
        <nav className="kn-crumbs" aria-label="Migas de pan">
          <a href="/">Inicio</a><span aria-hidden="true">/</span><span>Kensa Contigo</span>
        </nav>
        <div className="kn-ct-hero" style={{ marginTop: '28px', borderRadius: '28px', background: G[0], padding: 'clamp(28px,5vw,64px)' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 'clamp(34px,4.2vw,54px)', lineHeight: 1.08, letterSpacing: '-0.03em', fontWeight: 600 }}>
              Tu propia página para que los pacientes te encuentren y agenden.
            </h1>
            <p style={{ marginTop: '24px', fontSize: '18px', lineHeight: 1.7, maxWidth: '34em' }}>
              Kensa Contigo le da a tu clínica una página en holakensa.com conectada a tu agenda. El paciente ve tus
              horarios libres y pide su cita, y después de la visita recibe por WhatsApp tu enlace para dejar una
              reseña en Google. Kensa ya ordenaba tu recepción; Contigo es la parte que ven tus pacientes.
            </p>
            <div className="kn-ct-ctas kn-prose">
              <a className="button" href={DEMO_PAGE} target="_blank" rel="noopener">Ver una página de ejemplo</a>
              <a className="kn-ct-ghost" href="/contacto/?interes=demo">Solicitar una demo</a>
            </div>
            <p style={{ fontSize: '13px', lineHeight: 1.7, color: '#4B5D69', marginTop: '14px' }}>
              La página de ejemplo es de una clínica ficticia y funciona igual que la tuya.
            </p>
          </div>
          <ShotSlot
            frame="S133 · Public clinic page (escritorio, 3840×2160)"
            mockup="Navegador Safari claro, inclinación ligera, fondo Magic o By Paper con tonos Costa"
            note="Recortar la franja «Página de demostración» de arriba antes de enmarcar."
            ratio="16 / 10"
          />
        </div>
      </section>

      <Section
        id="te-encuentran"
        title="Cuando un paciente te busca, encuentra dónde agendar"
        flip
        slot={<ShotSlot frame="S128 · Google Maps and Instagram (escritorio)" mockup="Sin dispositivo: estilo Glass Light, esquinas Round, sombra Hug" note="Acercar al recuadro «Cómo ponerla en Google Maps e Instagram»." />}
      >
        <p>
          Hoy los pacientes buscan en Google Maps, ven tu Instagram o reciben tu tarjeta, y terminan escribiendo para
          preguntar si hay lugar. Con Contigo, ese mismo enlace los lleva a una página donde ven tus horarios libres.
        </p>
        <ul className="kn-ct-list">
          <li><b>Una dirección propia</b>holakensa.com/c/tu-clinica, con doctores, fotos, servicios y precios, preguntas frecuentes, horario y ubicación.</li>
          <li><b>Un enlace por sucursal</b>Listo para el perfil de Google de cada sucursal, que abre la página con esa sucursal elegida.</li>
          <li><b>Tú la editas</b>Desde Configuración, con vista previa en celular y computadora antes de publicar.</li>
        </ul>
        <p className="kn-ct-note">Google puede tardar unos días en mostrar tu enlace. Kensa no controla cómo Google ordena los resultados.</p>
      </Section>

      <Section
        id="agendan"
        title="La página toma los horarios de tu agenda"
        slot={<ShotSlot frame="S141 · Mobile, pick a time (780×1688)" mockup="iPhone 17 Pro de frente, sin inclinación, fondo Magic" note="Recortar la franja «Página de demostración». Alternativa en pareja: S141 + S144 en el diseño de dos iPhone." ratio="9 / 16" maxWidth="360px" />}
      >
        <p>
          A las diez de la noche nadie contesta el teléfono, pero la página sí muestra qué horarios quedan. El paciente
          elige sucursal, tipo de cita y hora, deja su nombre y su WhatsApp, o prefiere escribirte directamente.
        </p>
        <ul className="kn-ct-list">
          <li><b>Solo horarios reales</b>Los toma de tu agenda en Kensa, con la duración de cada tipo de cita y tus días cerrados.</li>
          <li><b>Nadie ve datos de otros pacientes</b>La página muestra horas libres, nunca nombres ni motivos de consulta.</li>
          <li><b>Si la hora se ocupó, lo avisa</b>La página revisa el horario otra vez al enviar y le pide elegir otro.</li>
        </ul>
      </Section>

      <Section
        id="una-agenda"
        title="Tu equipo confirma, y todo queda en una sola agenda"
        flip
        slot={<ShotSlot frame="S37 · Requests to confirm, close-up" mockup="Sin dispositivo: estilo Inset Light, sombra Spread, fondo By Paper" note="Falta en el tablero un cuadro con la etiqueta de cita «Web»: agregarlo si se quiere mostrar el origen." ratio="1 / 1" maxWidth="440px" />}
      >
        <p>
          Cada solicitud de la página llega a Por confirmar, junto a las de WhatsApp y las que registra recepción. El
          horario deja de aparecer en la página en cuanto alguien lo pide, así que no se empalman citas.
        </p>
        <ul className="kn-ct-list">
          <li><b>Tu equipo decide</b>Ninguna cita entra a la agenda sin que alguien la confirme, y el paciente recibe la confirmación por WhatsApp.</li>
          <li><b>Tus pacientes siguen siendo tuyos</b>En tu página no aparecen otras clínicas ni anuncios, y tu lugar no se vende a nadie.</li>
          <li><b>Si ya estás en un directorio</b>Puedes conservar tu perfil ahí y poner el enlace de tu página para recibir las citas en tu agenda.</li>
        </ul>
      </Section>

      <Section
        id="resenas"
        title="Después de la visita, una invitación a dejar reseña"
        slot={<ShotSlot frame="No existe en el tablero: falta el mensaje de reseña en WhatsApp y el botón «Marcar como atendida»" mockup="iPhone 17 Pro, chat de WhatsApp de frente, fondo Magic" note="Crear el cuadro en el tablero con el texto real del mensaje (app/clinic_page/reviews.py)." ratio="9 / 16" maxWidth="360px" />}
      >
        <p>
          Las reseñas se piden casi siempre de memoria, y casi nunca. Cuando recepción marca una visita como atendida,
          Kensa le manda al paciente por WhatsApp el enlace de reseña de tu perfil de Google.
        </p>
        <ul className="kn-ct-list">
          <li><b>El mismo mensaje para todos</b>Sin preguntar antes si quedó contento y sin filtrar a nadie, como piden las reglas de Google.</li>
          <li><b>Una vez cada 90 días, como máximo</b>A un número que ya recibió la invitación no se le vuelve a pedir antes.</li>
          <li><b>Sin nada a cambio</b>No se ofrecen descuentos ni regalos por una reseña.</li>
        </ul>
        <p className="kn-ct-note">Fuera de la ventana de 24 horas de WhatsApp, la invitación sale como mensaje aprobado y Meta puede cobrarlo a tu clínica.</p>
      </Section>

      <Section
        id="google"
        title="Una página hecha para que Google la entienda"
        flip
        slot={<ShotSlot frame="S121 · Public page settings (lista de revisión)" mockup="Sin dispositivo: estilo Glass Light, esquinas Round, sombra Hug" note="Acercar a la lista con «Listo» y «Falta 1»." />}
      >
        <p>
          Una página con solo un nombre y un calendario se parece a todas las demás. Por eso Configuración te muestra
          una lista: dirección, cédula de cada doctor, una foto, servicios descritos y texto propio.
        </p>
        <ul className="kn-ct-list">
          <li><b>Se agrega sola al mapa del sitio</b>Cuando la lista está completa, tu página entra al mapa del sitio de holakensa.com para que Google la encuentre.</li>
          <li><b>Mientras tanto, funciona igual</b>Los pacientes pueden agendar desde el primer día; solo se le pide a Google esperar.</li>
          <li><b>Datos que Google lee</b>Cada sucursal y cada doctor llevan sus datos estructurados: dirección, horario y cédulas.</li>
        </ul>
        <p className="kn-ct-note">La lista es el criterio de Kensa, no una regla de Google, y no promete ninguna posición en los resultados.</p>
      </Section>

      <section className="wrap" style={{ paddingTop: '104px' }} aria-labelledby="pruebalo-t">
        <h2 id="pruebalo-t" style={{ margin: 0, fontSize: 'clamp(28px,3.2vw,40px)', lineHeight: 1.1, letterSpacing: '-0.03em', fontWeight: 600 }}>
          Compruébalo antes de decidir
        </h2>
        <ul className="kn-ct-proof">
          <li>
            <h3>Abre la página de ejemplo</h3>
            <p>Elige un horario como lo haría un paciente. La clínica es ficticia; la página es la misma que tendrías.</p>
            <a href={DEMO_PAGE} target="_blank" rel="noopener">Ver la página de ejemplo</a>
          </li>
          <li>
            <h3>Pide una vista previa con tus datos</h3>
            <p>Armamos una vista previa privada de tu página con la información pública de tu perfil de Google. Nadie más la ve.</p>
            <a href="/contacto/?interes=demo">Pedir mi vista previa</a>
          </li>
          <li>
            <h3>Revísala con tu equipo</h3>
            <p>En la demostración ves cómo llega una solicitud a Por confirmar y cómo se marca una visita como atendida.</p>
            <a href="/contacto/?interes=demo">Agendar una demostración</a>
          </li>
        </ul>
      </section>

      <section className="wrap kn-prose kn-faq" aria-labelledby="preguntas-frecuentes" style={{ paddingTop: '88px', maxWidth: '860px' }}>
        <h2 id="preguntas-frecuentes">Preguntas frecuentes</h2>
        {FAQ_CONTIGO.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="wrap" style={{ paddingTop: '72px', paddingBottom: '96px' }}>
        <div className="kn-prose kn-related" style={{ padding: 'clamp(26px,4vw,40px)', borderRadius: '24px', background: '#0E2A3B', color: '#DCE6EC' }}>
          <h2>Tu página y tu recepción, en un solo lugar</h2>
          <p>Contigo usa la misma agenda, el mismo WhatsApp y el mismo equipo que ya trabajan en Kensa.</p>
          <a className="button" href="/contacto/?interes=demo">Solicitar una demo</a>
          <p>¿Prefieres escribir? <a href={whatsapp('contigo')} target="_blank" rel="noopener" data-wa="contigo" style={{ color: '#FFFFFF' }}>Pregúntanos por WhatsApp</a></p>
        </div>
      </section>
    </CostaShell>
  );
}
