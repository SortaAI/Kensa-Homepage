'use client';
// Main navigation. Two ways in: Producto (what Kensa does, by module) and Soluciones (is it for a
// clinic like mine, by situation or type of clinic). Cómo funciona, Precios and Recursos follow, then
// the trial CTA. Under 1180px there is no room for Cómo funciona; it stays in the Producto menu.
import React from 'react';
import { link } from '@/lib/dc';
import CostaMegaMenu from './CostaMegaMenu';
import CostaSoluciones from './CostaSoluciones';
import CostaDropdown from './CostaDropdown';
import NewBadge from './NewBadge';

// Browsers give buttons their own font (Arial), so the menu buttons must ask for the site's here:
// this bar is on every page, and only some pages set it for all buttons.
const CSS =
  '.kn-nav button{font:inherit;cursor:pointer}\n@media (max-width:1180px){.kn-navhow{display:none}}\n@media (max-width:1040px){.kn-navlinks,.kn-navlogin{display:none !important}.kn-navmenu{display:flex !important}}body{margin:0}\n@keyframes kn-drop{from{opacity:0;transform:translateY(-6px)}}\n#menu-funciones,#menu-recursos,#menu-movil{animation:kn-drop .22s cubic-bezier(.16,1,.3,1)}\n@media (prefers-reduced-motion:reduce){#menu-funciones,#menu-recursos,#menu-movil{animation:none}}\n@media (max-width:600px){.kn-nav{padding:6px 6px 6px 16px !important;gap:8px !important}.kn-navdemo{padding:10px 14px !important;font-size:14px !important}}\n@media (max-width:400px){.kn-nav{padding-left:12px !important;gap:6px !important}.kn-navdemo{padding:10px 11px !important;font-size:13px !important}}\n@media (max-width:370px){.kn-nav img{height:21px !important}}';

const TRIAL = '/contacto/?interes=prueba';

const triggerStyle = (open) => ({
  background: open ? '#F2E9E5' : 'transparent',
  border: '0',
  color: '#0E2A3B',
  borderRadius: '999px',
  padding: '10px 12px 10px 14px',
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  fontSize: '15px',
});

function Chevron({ open }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${open ? 180 : 0}deg)`, transition: 'transform .15s ease-out' }}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

const MENUS = [
  { key: 'p', label: 'Producto', id: 'menu-producto' },
  { key: 's', label: 'Soluciones', id: 'menu-soluciones' },
];

const MOBILE = [
  ['Producto', link('Costa-Funciones-cs02.dc.html')],
  ['Kensa Contigo', link('Contigo.dc.html')],
  ['Soluciones', '/para/consultorios-medicos/'],
  ['Cómo funciona', link('Costa-ComoFunciona-cs03.dc.html')],
  ['Precios', link('Costa-Precios-cs04.dc.html')],
  ['Recursos', '/recursos/'],
  ['Seguridad', link('Costa-Seguridad-cs05.dc.html')],
  ['Contacto', link('Costa-Contacto-cs06.dc.html')],
  ['Iniciar sesión', 'https://app.holakensa.com'],
];

export default class CostaNavegacion extends React.Component {
  constructor(props) {
    super(props);
    this.state = { open: null };
  }
  toggle(k) {
    this.setState((st) => ({ open: st.open === k ? null : k }));
  }
  render() {
    const o = this.state.open;
    const panel = { position: 'absolute', zIndex: '50', left: 'clamp(16px,4vw,40px)', right: 'clamp(16px,4vw,40px)', top: 'calc(100% + 8px)' };
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <div
          style={{ fontFamily: "'Poppins', system-ui, sans-serif", color: '#0E2A3B', width: '100%', boxSizing: 'border-box', position: 'relative', zIndex: '40', maxWidth: '1200px', margin: '0 auto', padding: '16px clamp(16px,4vw,40px) 0' }}
        >
          <nav
            aria-label="Principal"
            className="kn-nav"
            onKeyDown={(e) => { if (e.key === 'Escape' && o) this.setState({ open: null }); }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', background: '#FFFFFF', border: '1px solid #E8DFDA', borderRadius: '999px', padding: '8px 8px 8px 20px', boxShadow: '0 8px 24px rgba(14,42,59,0.06)' }}
          >
            <a href={link('Costa-Inicio-cs01.dc.html')} aria-label="Kensa, inicio" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
              <img src="/img/kensa-logo-azul.svg" width="111" height="26" alt="Kensa" style={{ display: 'block', height: '26px', width: 'auto' }} />
            </a>
            <ul className="navlinks kn-navlinks" style={{ listStyle: 'none', margin: '0', padding: '0', display: 'flex', alignItems: 'center', gap: '2px', fontSize: '15px', whiteSpace: 'nowrap' }}>
              {MENUS.map((m) => (
                <li key={m.key}>
                  <button type="button" className="kn-trigger" aria-expanded={o === m.key} aria-controls={o === m.key ? m.id : undefined} onClick={() => this.toggle(m.key)} style={triggerStyle(o === m.key)}>
                    {m.label}
                    <Chevron open={o === m.key} />
                  </button>
                </li>
              ))}
              <li className="kn-navhow">
                <a className="kn-trigger" href={link('Costa-ComoFunciona-cs03.dc.html')} style={{ display: 'block', textDecoration: 'none', color: '#0E2A3B', borderRadius: '999px', padding: '10px 14px' }}>
                  Cómo funciona
                </a>
              </li>
              <li>
                <a className="kn-trigger" href={link('Costa-Precios-cs04.dc.html')} style={{ display: 'block', textDecoration: 'none', color: '#0E2A3B', borderRadius: '999px', padding: '10px 14px' }}>
                  Precios
                </a>
              </li>
              <li>
                <button type="button" className="kn-trigger" aria-expanded={o === 'r'} aria-controls={o === 'r' ? 'menu-recursos' : undefined} onClick={() => this.toggle('r')} style={triggerStyle(o === 'r')}>
                  Recursos
                  <Chevron open={o === 'r'} />
                </button>
              </li>
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <a href="https://app.holakensa.com" className="hide-sm kn-trigger kn-navlogin" style={{ textDecoration: 'none', whiteSpace: 'nowrap', color: '#0E2A3B', fontSize: '15px', padding: '11px 14px', borderRadius: '999px' }}>
                Iniciar sesión
              </a>
              <a className="kn-btn kn-navdemo" href={TRIAL} style={{ textDecoration: 'none', fontSize: '15px', fontWeight: '500', padding: '11px 20px', borderRadius: '999px', background: '#18648A', color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                Prueba 14 días gratis
              </a>
              <button
                type="button"
                className="kn-ghost show-sm kn-navmenu"
                aria-label={o === 'm' ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={o === 'm'}
                aria-controls={o === 'm' ? 'menu-movil' : undefined}
                onClick={() => this.toggle('m')}
                style={{ display: 'none', width: '44px', height: '44px', border: '1px solid #E3D9D3', borderRadius: '999px', background: '#FFFFFF', color: '#0E2A3B', alignItems: 'center', justifyContent: 'center' }}
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={o === 'm' ? 'M18 6 6 18M6 6l12 12' : 'M3 12h18M3 6h18M3 18h18'} />
                </svg>
              </button>
            </div>
          </nav>
          {o === 'p' ? <div id="menu-producto" style={panel}><CostaMegaMenu /></div> : null}
          {o === 's' ? <div id="menu-soluciones" style={{ ...panel, left: 'max(clamp(16px,4vw,40px), calc(50% - 380px))', right: 'auto', width: 'min(760px, calc(100% - 32px))' }}><CostaSoluciones /></div> : null}
          {o === 'r' ? (
            <div id="menu-recursos" style={{ position: 'absolute', zIndex: '50', top: 'calc(100% + 8px)', left: '50%', width: '380px', maxWidth: 'calc(100% - 32px)' }}>
              <CostaDropdown />
            </div>
          ) : null}
          {o === 'm' ? (
            <div id="menu-movil" style={{ marginTop: '8px', background: '#FFFFFF', border: '1px solid #E8DFDA', borderRadius: '24px', boxShadow: '0 24px 60px rgba(14,42,59,0.14)', padding: '12px', overscrollBehavior: 'contain' }}>
              <ul style={{ listStyle: 'none', margin: '0', padding: '0', display: 'flex', flexDirection: 'column' }}>
                {MOBILE.map(([name, href]) => (
                  <li key={name}>
                    <a className="kn-item" href={href} style={{ display: 'block', padding: '14px 12px', borderRadius: '12px', textDecoration: 'none', color: '#0E2A3B', fontSize: '16px' }}>
                      {name}{name === 'Kensa Contigo' && <NewBadge />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </>
    );
  }
}
