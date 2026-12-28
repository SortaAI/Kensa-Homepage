'use client';
// Generated from the design canvas, Costa palette (Costa-PiePagina-cs12.dc.html), then edited by hand where noted.
import React from 'react';
import { DCLogic, link } from '@/lib/dc';
import { whatsapp } from '@/lib/contact';
import NewBadge from './NewBadge';

// Link groups sit on a grid whose rows are always full. Three columns: Producto, Conoce Kensa and
// Kensa, then Conversemos with the specialties across the other two. Two columns on phones, with the
// specialties across both.
const CSS = `body{margin:0}
.kn-foot{font-family:'Poppins',system-ui,sans-serif;color:#0E2A3B;width:100%;box-sizing:border-box;max-width:1200px;margin:0 auto;padding:96px clamp(16px,4vw,40px) 24px}
.kn-foot *{box-sizing:border-box}
.kn-foot__card{background:#F2E9E5;border-radius:32px;padding:clamp(20px,5vw,56px)}
.kn-foot__top{display:grid;grid-template-columns:minmax(0,280px) minmax(0,1fr);gap:40px 64px}
.kn-foot__brand p{margin:14px 0 20px;max-width:320px;font-size:15px;line-height:1.6;color:#4B5D69}
.kn-foot a.kn-foot__cta{display:inline-block;padding:11px 18px;border-radius:999px;background:#18648A;color:#FFFFFF;font-size:14px;font-weight:500;text-decoration:none}
.kn-foot a.kn-foot__cta:hover{background:#114E6C}
.kn-foot__groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 24px}
.kn-foot h2{margin:0 0 8px;font-size:13px;line-height:1.5;font-weight:500;color:#4B5D69}
.kn-foot ul{list-style:none;margin:0;padding:0}
.kn-foot li{font-size:14px;line-height:1.5}
.kn-foot li a{display:inline-flex;align-items:center;gap:6px;padding:5px 0;color:#0E2A3B;text-decoration:none}
.kn-foot li a:hover{text-decoration:underline;text-underline-offset:4px}
.kn-foot__spec{grid-column:span 2}
.kn-foot__spec ul{display:grid;grid-auto-flow:column;grid-template-rows:repeat(5,auto);grid-template-columns:repeat(2,minmax(0,1fr));column-gap:24px}
.kn-foot__end{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 32px;margin-top:48px;padding-top:20px;border-top:1px solid #DED3CD;font-size:13px;line-height:1.6;color:#4B5D69}
.kn-foot__end p{margin:0}
.kn-foot__legal{display:flex;flex-wrap:wrap;gap:4px 18px}
.kn-foot__legal a{color:#4B5D69}
@media (max-width:1180px){.kn-foot__top{grid-template-columns:minmax(0,1fr)}}
@media (max-width:600px){.kn-foot__card{padding:32px 20px}.kn-foot__groups,.kn-foot__spec ul{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);column-gap:12px}.kn-foot__groups{row-gap:28px}.kn-foot li a{padding:7px 0}}`;

class Logic extends DCLogic {
  renderVals() {
    return {
      cols: [
        {
          title: 'Producto',
          links: [
            { t: 'Kensa Contigo', href: 'Contigo.dc.html' },
            { t: 'Kensa Responde', href: '/producto/responde/' },
            { t: 'Kensa Agenda', href: '/producto/agenda/' },
            { t: 'Kensa Formatos', href: '/producto/formatos/' },
            { t: 'Kensa Expedientes', href: '/producto/expedientes/' },
          ],
        },
        {
          title: 'Conoce Kensa',
          links: [
            { t: 'Cómo funciona', href: 'Costa-ComoFunciona-cs03.dc.html' },
            { t: 'Precios', href: 'Costa-Precios-cs04.dc.html' },
            { t: 'Seguridad', href: 'Costa-Seguridad-cs05.dc.html' },
            { t: 'Todas las funciones', href: 'Costa-Funciones-cs02.dc.html' },
          ],
        },
        {
          title: 'Kensa',
          links: [
            { t: 'Clínicas fundadoras', href: '/precios/#planes' },
            { t: 'Quién lo hace', href: 'Costa-QuienLoHace-cs07.dc.html' },
            { t: 'Recursos para clínicas', href: '/recursos/' },
            { t: 'Preguntas frecuentes', href: '/precios/#preguntas' },
          ],
        },
        {
          title: 'Conversemos',
          links: [
            { t: 'Contacto', href: 'Costa-Contacto-cs06.dc.html' },
            { t: 'WhatsApp', href: whatsapp('general'), ext: true },
            { t: 'contacto@holakensa.com', href: 'mailto:contacto@holakensa.com' },
          ],
        },
      ],
      // Hand-added: one link per audience page (/para/). Twice as wide as the other groups, so the
      // long list does not stretch one column.
      spec: {
        title: 'Para tu especialidad',
        links: [
          { t: 'Consultorios médicos', href: '/para/consultorios-medicos/' },
          { t: 'Clínicas dentales', href: '/para/clinicas-dentales/' },
          { t: 'Psicólogos', href: '/para/psicologos/' },
          { t: 'Pediatras', href: '/para/pediatras/' },
          { t: 'Ginecólogos', href: '/para/ginecologos/' },
          { t: 'Dermatólogos', href: '/para/dermatologos/' },
          { t: 'Fisioterapeutas', href: '/para/fisioterapeutas/' },
          { t: 'Nutriólogos', href: '/para/nutriologos/' },
          { t: 'Clínicas estéticas', href: '/para/clinicas-esteticas/' },
          ],
      },
    };
  }
}

export default class CostaPiePagina extends Logic {
  render() {
    const { cols, spec } = this.renderVals();
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <footer className="kn-foot">
          <div className="kn-foot__card">
            <div className="kn-foot__top">
              <div className="kn-foot__brand">
                <a href={link('Costa-Inicio-cs01.dc.html')} aria-label="Kensa, inicio" style={{ display: 'inline-block' }}>
                  <img src="/img/kensa-logo-azul.svg" width="111" height="26" alt="Kensa" style={{ display: 'block', height: '26px', width: 'auto' }} />
                </a>
                <p>El flujo de tu clínica, de la solicitud al expediente firmado. Hecho para clínicas en México.</p>
                <a className="kn-foot__cta" href="/contacto/?interes=prueba">Prueba 14 días gratis</a>
              </div>
              <div className="kn-foot__groups">
                {cols.map((c) => (
                  <div key={c.title}>
                    <h2>{c.title}</h2>
                    <ul>
                      {c.links.map((l) => (
                        <li key={l.t}>
                          <a href={link(l.href)}>
                            <span>
                              {l.href.startsWith('mailto:') ? <>contacto@<wbr />holakensa.com</> : l.t}
                              {l.t === 'Kensa Contigo' && <NewBadge />}
                            </span>
                            {l.ext ? (
                              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M7 17 17 7m0 0H7m10 0v10" />
                              </svg>
                            ) : null}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="kn-foot__spec">
                  <h2>{spec.title}</h2>
                  <ul>
                    {spec.links.map((l) => (
                      <li key={l.href}><a href={l.href}>{l.t}</a></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="kn-foot__end">
              <p>
                © 2026 <span translate="no">Kensa</span>. Todos los derechos reservados.
                <br />
                Kensa trata los datos por cuenta de cada clínica. La clínica sigue siendo la responsable de ellos.
              </p>
              <div className="kn-foot__legal">
                <a href="/privacidad/">Privacidad</a>
                <a href="/terminos/">Términos</a>
                <a href="/privacidad/#cookies" data-cookie-preferences="">Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      </>
    );
  }
}
