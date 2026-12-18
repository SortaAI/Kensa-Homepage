// The hero illustration of the specialty pages: a WhatsApp request becomes a confirmed
// visit with its forms ready, and the visit ends signed and sealed. Pure CSS: it plays once on load and, with reduced motion,
// shows the finished state. The text lives in content/para/<slug>.json under "flow".
const ACTIONS = ['Agendar', 'Reagendar', 'Hablar con recepción'];

function Check() {
  return (
    <svg className="kn-flow__check" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="8" />
      <path d="M5.5 9.2 7.8 11.5 12.5 6.6" />
    </svg>
  );
}

export default function FlowGraphic({ flow }) {
  const { msg, action = 'Agendar', request, docs } = flow;
  const label = `Ejemplo: un paciente escribe por WhatsApp, recepción confirma la cita (${request}), los formatos ${docs.join(', ')} quedan listos y, tras la consulta, el expediente queda firmado y sellado.`;
  const t = (i) => ({ '--d': `${i * 0.45}s` });
  return (
    <figure className="kn-flow" role="img" aria-label={label}>
      <div className="kn-flow__chat" aria-hidden="true">
        <div className="kn-flow__head">
          <span className="kn-flow__avatar">C</span>
          <span><b>Tu clínica</b><small>Cuenta de empresa</small></span>
        </div>
        <div className="kn-flow__body">
          <p className="kn-flow__bubble kn-flow__bubble--in kn-flow__step" style={t(1)}>{msg}</p>
          <p className="kn-flow__bubble kn-flow__bubble--out kn-flow__step" style={t(2)}>
            Hola, soy el asistente de la clínica. ¿En qué te puedo ayudar?
          </p>
          <div className="kn-flow__chips kn-flow__step" style={t(3)}>
            {ACTIONS.map((a) => (
              <span key={a} className={a === action ? 'is-on' : undefined}>{a}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="kn-flow__card kn-flow__step" style={t(4)} aria-hidden="true">
        <div className="kn-flow__row">
          <span className="kn-flow__title">Solicitud de cita</span>
          <span className="kn-flow__status">
            <span className="kn-flow__pend" style={t(6)}>Por confirmar</span>
            <span className="kn-flow__ok" style={t(6)}>Confirmada</span>
          </span>
        </div>
        <p className="kn-flow__req">{request}</p>
        <ul className="kn-flow__docs">
          {docs.map((d, i) => (
            <li key={d} style={t(7 + i)}><Check />{d}</li>
          ))}
        </ul>
        <p className="kn-flow__seal kn-flow__step" style={t(8 + docs.length)}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="10.5" width="16" height="10.5" rx="2.5" />
            <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          </svg>
          Tras la consulta: firmado y sellado
        </p>
      </div>
    </figure>
  );
}

export const FLOW_CSS = `
.kn-flow{position:relative;margin:0;width:100%;max-width:440px;justify-self:center;display:flex;flex-direction:column;font-size:14px;line-height:1.45;color:#0E2A3B}
.kn-flow__chat{width:min(100%,330px);border-radius:26px;background:#EFEAE2;box-shadow:0 1px 2px rgba(14,42,59,.08),0 22px 48px rgba(14,42,59,.14);overflow:hidden;border:1px solid rgba(14,42,59,.08)}
.kn-flow__head{display:flex;align-items:center;gap:10px;padding:12px 16px;background:#FFFFFF;border-bottom:1px solid rgba(14,42,59,.08)}
.kn-flow__head b{display:block;font-weight:600;font-size:14px}
.kn-flow__head small{display:block;font-size:12px;color:#4B5D69}
.kn-flow__avatar{flex:0 0 32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#E3EEF4;color:#18648A;font-weight:600}
.kn-flow__body{display:flex;flex-direction:column;gap:8px;padding:16px 14px 64px}
.kn-flow__bubble{margin:0;max-width:86%;padding:8px 12px;border-radius:14px;box-shadow:0 1px 1px rgba(14,42,59,.08);text-wrap:pretty}
.kn-flow__bubble--in{align-self:flex-end;background:#D9FDD3;border-top-right-radius:4px}
.kn-flow__bubble--out{align-self:flex-start;background:#FFFFFF;border-top-left-radius:4px}
.kn-flow__chips{display:flex;flex-wrap:wrap;gap:6px}
.kn-flow__chips span{padding:6px 10px;border-radius:999px;background:#FFFFFF;color:#18648A;font-size:13px;font-weight:500;box-shadow:0 1px 1px rgba(14,42,59,.08)}
.kn-flow__chips .is-on{background:#18648A;color:#FFFFFF}
.kn-flow__card{position:relative;margin:-44px 0 0 auto;width:min(88%,300px);padding:16px 18px;border-radius:20px;background:#FFFFFF;border:1px solid rgba(14,42,59,.08);box-shadow:0 2px 4px rgba(14,42,59,.06),0 24px 50px rgba(14,42,59,.16)}
.kn-flow__row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.kn-flow__title{font-weight:600}
.kn-flow__status{display:grid;font-size:12px;font-weight:500}
.kn-flow__status>span{grid-area:1/1;padding:3px 9px;border-radius:999px;text-align:center}
.kn-flow__pend{background:#FDF1DC;color:#7A4D00;opacity:0}
.kn-flow__ok{background:#E2F3E8;color:#1D6436}
.kn-flow__req{margin:6px 0 12px;color:#4B5D69}
.kn-flow__docs{list-style:none;margin:0;padding:12px 0 0;border-top:1px solid #EEE6E2;display:flex;flex-direction:column;gap:8px}
.kn-flow__docs li{display:flex;align-items:center;gap:8px}
.kn-flow__check circle{fill:#E2F3E8}
.kn-flow__seal{display:flex;align-items:center;gap:8px;margin:12px 0 0;padding-top:12px;border-top:1px solid #EEE6E2;font-size:13px;color:#4B5D69}
.kn-flow__seal svg{flex:0 0 16px;fill:none;stroke:#18648A;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.kn-flow__check path{fill:none;stroke:#1D6436;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@media (prefers-reduced-motion:no-preference){
  .kn-flow__step{animation:kn-flow-in .6s cubic-bezier(.16,1,.3,1) var(--d) both}
  .kn-flow__pend{animation:kn-flow-out .3s ease-out var(--d) both}
  .kn-flow__ok{animation:kn-flow-pop .45s cubic-bezier(.16,1,.3,1) var(--d) both}
  .kn-flow__docs li{animation:kn-flow-in .45s cubic-bezier(.16,1,.3,1) var(--d) both}
  .kn-flow__check path{stroke-dasharray:12;animation:kn-flow-tick .4s ease-out calc(var(--d) + .15s) both}
}
@keyframes kn-flow-in{from{opacity:0;transform:translateY(10px)}}
@keyframes kn-flow-out{from{opacity:1}to{opacity:0}}
@keyframes kn-flow-pop{from{opacity:0;transform:scale(.85)}}
@keyframes kn-flow-tick{from{stroke-dashoffset:12}to{stroke-dashoffset:0}}
`;
