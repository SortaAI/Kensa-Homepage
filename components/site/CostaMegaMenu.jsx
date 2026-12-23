'use client';
// Funciones mega menu. Organized by what the clinic gets, not by every screen: Kensa Contigo
// (the part patients see) is featured on its own, then three outcomes of the front-desk flow,
// each naming the feature pages that deliver it. Smaller settings pages sit in one line below.
import React from 'react';
import { link } from '@/lib/dc';

const CSS = `
.kn-mm{font-family:'Poppins',system-ui,sans-serif;color:#0E2A3B;box-sizing:border-box;width:100%;background:#FFFFFF;border:1px solid #E8DFDA;border-radius:24px;box-shadow:0 24px 60px rgba(14,42,59,0.14);padding:20px;display:grid;grid-template-columns:minmax(240px,0.9fr) minmax(0,3fr);gap:20px}
.kn-mm *{box-sizing:border-box}
.kn-mm__feat{background:#0E2A3B;color:#F7F2EF;border-radius:18px;padding:24px;display:flex;flex-direction:column;gap:12px}
.kn-mm__feat h2{margin:0;font-size:22px;font-weight:600;line-height:1.2;letter-spacing:-0.02em}
.kn-mm__feat p{margin:0;font-size:14px;line-height:1.55;color:#DCE6EC;text-wrap:pretty}
.kn-mm__feat ul{list-style:none;margin:4px 0 0;padding:0;font-size:13px;line-height:1.5;color:#DCE6EC}
.kn-mm__feat li{padding:6px 0;border-top:1px solid rgba(220,230,236,.2)}
.kn-mm__cta{margin-top:auto;align-self:flex-start;text-decoration:none;font-size:14px;font-weight:500;padding:11px 18px;border-radius:999px;background:#FFFFFF;color:#0E2A3B}
.kn-mm__cta:hover{background:#F2E9E5;color:#0E2A3B}
.kn-mm__feat a.kn-mm__sub{font-size:14px;color:#FFFFFF;text-underline-offset:3px}
.kn-mm__main{display:flex;flex-direction:column;gap:16px;min-width:0}
.kn-mm__cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.kn-mm__col{padding:14px;border-radius:16px}
.kn-mm__col h2{margin:0;font-size:16px;font-weight:600;line-height:1.3;letter-spacing:-0.01em;text-wrap:balance}
.kn-mm__col > p{margin:6px 0 12px;font-size:13px;line-height:1.5;color:#4B5D69;text-wrap:pretty}
.kn-mm__col ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.kn-mm__col li a{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;margin:0 -10px;border-radius:10px;text-decoration:none;color:#0E2A3B;font-size:14px}
.kn-mm__col li a:hover,.kn-mm__col li a:focus-visible{background:#F2E9E5}
.kn-mm__col li a svg{flex:0 0 auto;color:#8A9AA5;transition:transform .2s cubic-bezier(.16,1,.3,1)}
.kn-mm__col li a:hover svg{transform:translateX(2px);color:#0E2A3B}
.kn-mm__col li:first-child a{font-weight:500}
.kn-mm__foot{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;border-top:1px solid #EEE6E2;padding:14px 14px 2px;font-size:13px;color:#4B5D69}
.kn-mm__foot a{color:#0E2A3B;text-underline-offset:3px}
.kn-mm__foot .kn-mm__all{margin-left:auto;font-weight:500}
@media (max-width:1180px){.kn-mm{grid-template-columns:minmax(0,1fr)}.kn-mm__feat{flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px 24px}.kn-mm__feat > div{flex:1 1 360px}.kn-mm__feat ul{display:none}.kn-mm__cta{margin-top:0}}
@media (prefers-reduced-motion:reduce){.kn-mm__col li a svg{transition:none}}
`;

const OUTCOMES = [
  {
    title: 'Una agenda en orden',
    line: 'Cada solicitud llega a un solo lugar y tu equipo la confirma.',
    items: [
      ['Agenda', 'Funcion-Agenda.dc.html'],
      ['Lista de espera', 'Funcion-ListaDeEspera.dc.html'],
      ['Asistente de WhatsApp', 'Funcion-Asistente.dc.html'],
      ['Mensajes', 'Funcion-Mensajes.dc.html'],
    ],
  },
  {
    title: 'Visitas listas antes de llegar',
    line: 'El paciente llena y firma sus formatos desde el celular.',
    items: [
      ['Preparar visitas', 'Funcion-PrepararVisitas.dc.html'],
      ['Formatos en el celular', 'Funcion-FormatosCelular.dc.html'],
      ['Autollenado', 'Funcion-Autollenado.dc.html'],
      ['Biblioteca de formatos', 'Funcion-Biblioteca.dc.html'],
      ['Tus propios formatos', 'Funcion-TusFormatos.dc.html'],
      ['Envíos', 'Funcion-Envios.dc.html'],
    ],
  },
  {
    title: 'Expedientes que no cambian',
    line: 'Firmados con cédula, sellados y con historial de acceso.',
    items: [
      ['Expedientes sellados', 'Funcion-ExpedientesSellados.dc.html'],
      ['Firmar y bloquear', 'Funcion-FirmarBloquear.dc.html'],
    ],
  },
];

const MORE = [
  ['Hoy y Pacientes', 'Funcion-Recepcion.dc.html'],
  ['Equipo y roles', 'Funcion-Equipo.dc.html'],
  ['Configuración guiada', 'Funcion-Configuracion.dc.html'],
];

const Arrow = () => (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

export default function CostaMegaMenu() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="kn-mm">
        <section className="kn-mm__feat" aria-labelledby="mm-contigo">
          <div>
            <h2 id="mm-contigo">Kensa Contigo</h2>
            <p style={{ marginTop: '8px' }}>
              La parte que ven tus pacientes: tu propia página para que te encuentren y agenden, y una invitación a
              dejar reseña en Google.
            </p>
          </div>
          <ul>
            <li>Horarios libres tomados de tu agenda</li>
            <li>Un enlace para cada sucursal</li>
            <li>Reseñas en Google después de la visita</li>
          </ul>
          <a className="kn-mm__cta" href={link('Contigo.dc.html')}>Conoce Contigo</a>
        </section>
        <div className="kn-mm__main">
          <div className="kn-mm__cols">
            {OUTCOMES.map((o, i) => (
              <section key={o.title} className="kn-mm__col" aria-labelledby={`mm-o${i}`}>
                <h2 id={`mm-o${i}`}>{o.title}</h2>
                <p>{o.line}</p>
                <ul>
                  {o.items.map(([name, href]) => (
                    <li key={href}>
                      <a className="kn-item" href={link(href)}>
                        {name}
                        <Arrow />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="kn-mm__foot">
            <span>También:</span>
            {MORE.map(([name, href]) => (
              <a key={href} href={link(href)}>{name}</a>
            ))}
            <a href={link('Costa-ComoFunciona-cs03.dc.html')}>Cómo funciona</a>
            <a className="kn-mm__all" href={link('Costa-Funciones-cs02.dc.html')}>Todas las funciones</a>
          </div>
        </div>
      </div>
    </>
  );
}
