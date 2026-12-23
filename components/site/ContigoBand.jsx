import ShotSlot, { SHOT_SLOT_CSS } from './ShotSlot';
import { link } from '@/lib/dc';

// A band that introduces Kensa Contigo on pages about the rest of Kensa. It sits apart from
// the reception flow on purpose: the flow is what the team does, Contigo is what patients see.
const CSS = `
.kn-cb{display:grid;grid-template-columns:minmax(0,1fr);gap:32px 56px;align-items:center;border-radius:28px;background:#0E2A3B;color:#F7F2EF;padding:clamp(28px,5vw,56px)}
@media (min-width:900px){.kn-cb{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.kn-cb__tag{margin:0;font-size:14px;font-weight:500;color:#F2C4AE}
.kn-cb h2{margin:10px 0 0;font-size:clamp(28px,3.4vw,42px);line-height:1.1;letter-spacing:-0.03em;font-weight:600;text-wrap:balance}
.kn-cb p.kn-cb__lead{margin:18px 0 0;line-height:1.7;color:#DCE6EC;max-width:34em}
.kn-cb ul{list-style:none;margin:22px 0 0;padding:0}
.kn-cb li{text-wrap:pretty;border-top:1px solid rgba(220,230,236,.22);padding:12px 0;line-height:1.55;color:#DCE6EC}
.kn-cb__ctas{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;margin-top:24px}
.kn-cb__btn{display:inline-block;background:#FFFFFF;color:#0E2A3B;text-decoration:none;font-size:15px;font-weight:500;padding:12px 20px;border-radius:999px}
.kn-cb__btn:hover{background:#F2E9E5;color:#0E2A3B}
.kn-cb a.kn-cb__link{color:#FFFFFF;font-size:15px;text-underline-offset:3px}
.kn-cb .kn-slot{background:none;border-radius:0;border-width:0 0 0 1.5px;border-color:rgba(220,230,236,.45);color:#DCE6EC}
.kn-cb .kn-slot b{color:#F2C4AE}.kn-cb .kn-slot dt{color:#F2C4AE}.kn-cb .kn-slot dd{color:#FFFFFF}
`;

export default function ContigoBand({ id = 'contigo' }) {
  return (
    <section id={id} className="wrap" style={{ paddingTop: '120px' }} aria-labelledby={`${id}-t`}>
      <style dangerouslySetInnerHTML={{ __html: SHOT_SLOT_CSS + CSS }} />
      <div className="kn-cb">
        <div>
          <p className="kn-cb__tag">Kensa Contigo · la parte que ven tus pacientes</p>
          <h2 id={`${id}-t`}>Tu propia página para que te encuentren y agenden</h2>
          <p className="kn-cb__lead">
            Cada clínica en Kensa tiene su página en holakensa.com, conectada a su agenda. El paciente ve tus horarios
            libres y pide su cita; tu equipo la confirma desde Por confirmar.
          </p>
          <ul>
            <li>Doctores, servicios y precios, horario y ubicación, con un enlace para cada sucursal.</li>
            <li>Después de cada visita atendida, una invitación por WhatsApp a dejar reseña en Google.</li>
            <li>Sin otras clínicas ni anuncios en tu página. Tus pacientes siguen siendo tuyos.</li>
          </ul>
          <div className="kn-cb__ctas">
            <a className="kn-cb__btn" href={link('Contigo.dc.html')}>Conoce Kensa Contigo</a>
            <a className="kn-cb__link" href="https://www.holakensa.com/c/clinica-valle-norte/" target="_blank" rel="noopener">Ver una página de ejemplo</a>
          </div>
        </div>
        <ShotSlot
          frame="S140 + S141 · Mobile public page y elegir horario (780×1688)"
          mockup="Dos iPhone 17 Pro lado a lado (diseño de dos dispositivos), fondo oscuro tono #0E2A3B"
          note="Recortar la franja «Página de demostración» en ambos."
          ratio="4 / 3"
        />
      </div>
    </section>
  );
}
