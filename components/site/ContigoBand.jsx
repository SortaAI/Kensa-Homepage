import { SHOTS } from '@/lib/shots';
import { link } from '@/lib/dc';

// A band that introduces Kensa Contigo on pages about the rest of Kensa. It sits apart from
// the reception flow on purpose: the flow is what the team does, Contigo is what patients see.
const CSS = `
.kn-cb__phones{display:flex;justify-content:center;align-items:flex-start;gap:clamp(12px,2.4vw,24px)}
.kn-cb__phone{width:min(44%,230px);padding:6px;border-radius:32px;background:#0E2A3B;box-shadow:0 30px 60px -18px rgba(14,42,59,.38)}
.kn-cb__phone:last-child{margin-top:48px}
.kn-cb__phone img{display:block;width:100%;height:auto;border-radius:26px}
.kn-cb{display:grid;grid-template-columns:minmax(0,1fr);gap:32px 56px;align-items:center;border-radius:28px;color:#0E2A3B;padding:clamp(28px,5vw,56px);background:radial-gradient(110% 90% at 100% 0%,#F6DCCD 0%,rgba(246,220,205,0) 58%),radial-gradient(90% 80% at 0% 100%,#D9E7F0 0%,rgba(217,231,240,0) 60%),#FFFFFF;border:1px solid #E8DFDA}
@media (min-width:900px){.kn-cb{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.kn-cb h2{margin:0;font-size:clamp(28px,3.4vw,42px);line-height:1.1;letter-spacing:-0.03em;font-weight:600;text-wrap:balance}
.kn-cb p.kn-cb__lead{margin:18px 0 0;line-height:1.7;color:#4B5D69;max-width:34em}
.kn-cb ul{list-style:none;margin:22px 0 0;padding:0}
.kn-cb li{text-wrap:pretty;border-top:1px solid #E8DFDA;padding:12px 0;line-height:1.55;color:#33495A}
.kn-cb__ctas{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;margin-top:24px}
.kn-cb__btn{display:inline-block;background:#18648A;color:#FFFFFF;text-decoration:none;font-size:15px;font-weight:500;padding:12px 20px;border-radius:999px}
.kn-cb__btn:hover{background:#114E6C;color:#FFFFFF}
.kn-cb a.kn-cb__link{color:#0E2A3B;font-size:15px;text-underline-offset:3px}
.kn-cb .kn-slot{background:none;border-radius:0;border-width:0 0 0 1.5px;border-color:rgba(220,230,236,.45);color:#DCE6EC}
.kn-cb .kn-slot b{color:#F2C4AE}.kn-cb .kn-slot dt{color:#F2C4AE}.kn-cb .kn-slot dd{color:#FFFFFF}
`;

export default function ContigoBand({ id = 'contigo' }) {
  return (
    <section id={id} className="wrap" style={{ paddingTop: '120px' }} aria-labelledby={`${id}-t`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="kn-cb">
        <div>
          <h2 id={`${id}-t`}>Kensa Contigo: <span style={{ color: '#18648A' }}>tu propia página para que te encuentren y agenden</span><span style={{ color: '#E0987A' }}>.</span></h2>
          <p className="kn-cb__lead">
            La parte de Kensa que ven tus pacientes. Cada clínica tiene su página en holakensa.com, conectada a su agenda. El paciente ve tus horarios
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
        <div className="kn-cb__phones">
          {[SHOTS['contigo-inicio-movil'], SHOTS['contigo-agendar-movil']].map((img) => (
            <div className="kn-cb__phone" key={img.src}>
              <img src={img.src} width={img.w} height={img.h} alt={img.alt} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
