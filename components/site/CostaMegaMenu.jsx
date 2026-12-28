'use client';
// "Producto" mega menu: the Kensa modules, each with a single benefit line, then the pages that
// explain Kensa as a whole. The detail lives on each page. A featured Contigo card on the right plays a clip of a patient
// booking (a small 4:3 cut of public/video/contigo.mp4; remake it when that clip changes).
import React from 'react';
import { link } from '@/lib/dc';
import { NavIcon } from './navIcons';
import NewBadge from './NewBadge';
import LoopVideo from './LoopVideo';

export const MENU_CSS = `
.kn-mm{font-family:'Poppins',system-ui,sans-serif;color:#0E2A3B;box-sizing:border-box;width:100%;background:#FFFFFF;border:1px solid #E8DFDA;border-radius:24px;box-shadow:0 24px 60px rgba(14,42,59,0.14);padding:16px;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) 300px;align-items:stretch;gap:16px}
.kn-mm *{box-sizing:border-box}
.kn-mm h2.kn-mm__h{margin:0;padding:8px 12px 6px;font-size:13px;line-height:1.5;font-weight:600;color:#9E4A29}
.kn-mm ul{list-style:none;margin:0;padding:0}
.kn-mm__mods{display:flex;flex-direction:column;gap:2px}
.kn-mm__it{display:flex;align-items:flex-start;gap:12px;padding:12px;border-radius:14px;text-decoration:none;color:#0E2A3B}
.kn-mm__it:hover,.kn-mm__it:focus-visible{background:#F2E9E5}
.kn-mm__ic{flex:0 0 40px;height:40px;border-radius:10px;border:1px solid #E3D9D3;background:#FFFFFF;display:grid;place-items:center;color:#18648A}
.kn-mm__it b{display:block;font-size:15px;font-weight:600;line-height:1.3}
.kn-mm__mods .kn-mm__it{align-items:center;padding:10px 12px}
.kn-mm__it span.kn-mm__l{display:block;margin-top:2px;font-size:13px;line-height:1.45;color:#4B5D69;text-wrap:pretty}
.kn-mm__foot{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;margin:10px 12px 4px;padding-top:12px;border-top:1px solid #EEE6E2;font-size:13px}
.kn-mm__foot a{color:#0E2A3B;text-underline-offset:3px}
.kn-mm__foot a:last-child{margin-left:auto;font-weight:500}
.kn-mm__feat{position:relative;display:flex;flex-direction:column;gap:12px;border-radius:18px;background:#0E2A3B;color:#F7F2EF;padding:16px}
.kn-mm__clip video{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:12px;background:#F1EBE1}
.kn-mm__clip .kn-video__loop{position:relative}
.kn-mm__clip .kn-video__loop button{position:absolute;z-index:1;right:8px;bottom:8px;display:flex;align-items:center;justify-content:center;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:rgba(14,42,59,.72);color:#FFFFFF;cursor:pointer}
.kn-mm__clip .kn-video__loop button:hover{background:#0E2A3B}
.kn-mm__clip .kn-video__loop button:focus-visible{outline:3px solid #FFFFFF;outline-offset:-5px}
.kn-mm__feat b{font-size:16px;font-weight:600;line-height:1.3;color:#FFFFFF;text-wrap:balance}
.kn-mm__feat a.kn-mm__go{font-size:14px;color:#F2C4AE;text-decoration:underline;text-underline-offset:3px}
.kn-mm__feat:hover a.kn-mm__go{color:#FFFFFF}
.kn-mm__go::after{content:'';position:absolute;inset:0;border-radius:18px}
.kn-mm__go:focus-visible{outline:none}.kn-mm__go:focus-visible::after{outline:2px solid #0E2A3B;outline-offset:3px}
.kn-mm__cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.kn-mm__plain a{display:block;padding:9px 12px;border-radius:10px;text-decoration:none;color:#0E2A3B;font-size:14px}
.kn-mm__plain a:hover,.kn-mm__plain a:focus-visible{background:#F2E9E5}
@media (max-width:1180px){.kn-mm{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 250px;gap:12px}}@media (max-width:720px){.kn-mm{grid-template-columns:minmax(0,1fr)}.kn-mm__cols{grid-template-columns:minmax(0,1fr)}}
`;

const MODULES = [
  ['Kensa Contigo', 'Que tus pacientes te encuentren y agenden.', 'Contigo.dc.html', 'browser'],
  ['Kensa Responde', 'Respuesta a cada paciente.', '/producto/responde/', 'chat'],
  ['Kensa Agenda', 'Sin empalmes, y los huecos se vuelven a ofrecer.', '/producto/agenda/', 'calendar'],
  ['Kensa Formatos', 'El paciente llena sus datos una sola vez.', '/producto/formatos/', 'file'],
  ['Kensa Expedientes', 'Firmados y protegidos.', '/producto/expedientes/', 'shield'],
];

const ABOUT = [
  ['Cómo funciona', 'De la solicitud al expediente.', 'Costa-ComoFunciona-cs03.dc.html', 'play'],
  ['Todas las funciones', 'Todo lo que hace Kensa.', 'Costa-Funciones-cs02.dc.html', 'clipboard'],
  ['Seguridad', 'Cuidamos los datos de tus pacientes.', 'Costa-Seguridad-cs05.dc.html', 'lock'],
  ['Clínicas fundadoras', 'Piloto de 45 días y precio reducido.', '/precios/#planes', 'star'],
];

function Group({ id, title, items }) {
  return (
    <div>
      <h2 className="kn-mm__h" id={id}>{title}</h2>
      <ul className="kn-mm__mods" aria-labelledby={id}>
        {items.map(([name, line, href, icon]) => (
          <li key={name}>
            <a className="kn-mm__it" href={link(href)}>
              <span className="kn-mm__ic"><NavIcon name={icon} size={20} /></span>
              <span>
                <b>{name}{name === 'Kensa Contigo' && <NewBadge />}</b>
                <span className="kn-mm__l">{line}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CostaMegaMenu() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: MENU_CSS }} />
      <div className="kn-mm">
        <Group id="prod-mod" title="Módulos" items={MODULES} />
        <Group id="prod-conoce" title="Conoce Kensa" items={ABOUT} />
        <div className="kn-mm__feat">
          <div className="kn-mm__clip">
            <LoopVideo src="/video/contigo-menu.mp4" poster="/video/contigo-menu.jpg" label="Una paciente pide su cita y tu equipo la confirma" />
          </div>
          <div>
            <b>Mira cómo agenda un paciente</b>
            <br />
            <a className="kn-mm__go" href="https://www.holakensa.com/c/clinica-valle-norte/" target="_blank" rel="noopener">Abrir la página de ejemplo</a>
          </div>
        </div>
      </div>
    </>
  );
}
