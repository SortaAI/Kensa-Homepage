'use client';
// Generated from the design canvas, Costa palette (Costa-Precios-cs04.dc.html), then edited by hand where noted.
import React from 'react';
import { DCLogic, link } from '@/lib/dc';
import { FAQ_PRECIOS } from '@/lib/faqs';
import CostaEncabezado from './CostaEncabezado';
import CostaPiePagina from './CostaPiePagina';
import WaNote from './WaNote';
import { CHECKOUT, CONTACT } from '@/lib/contact';
import { NavIcon } from './navIcons';
import NewBadge from './NewBadge';

const TRIAL = '/contacto/?interes=prueba';
const INCLUDED = [
  ['Kensa Contigo', 'Contigo.dc.html', 'browser', 'Tu propia página para que los pacientes pidan su cita.', ['Horarios libres a la vista', 'Solicitudes llegan a Por confirmar', 'Invitación a reseñar en Google']],
  ['Kensa Responde', '/producto/responde/', 'chat', 'Cada mensaje de WhatsApp recibe respuesta, también de noche.', ['Menú en tu mismo número', 'Una bandeja para el equipo']],
  ['Kensa Agenda', '/producto/agenda/', 'calendar', 'Citas sin empalmes y huecos que se vuelven a ofrecer.', ['Vista de día, semana y mes', 'Lista de espera, una oferta a la vez']],
  ['Kensa Formatos', '/producto/formatos/', 'file', 'El paciente llena y firma en su celular.', ['7 formatos o los tuyos', 'Sus datos se escriben una vez']],
  ['Kensa Expedientes', '/producto/expedientes/', 'shield', 'Expedientes firmados, bloqueados y comprobables.', ['Firma con cédula verificada', 'Sello y página de verificación']],
];
const INC_CSS = `.pr-inc-head{display:grid;grid-template-columns:1.1fr 1fr;gap:24px 48px;align-items:end;margin-bottom:36px}
.pr-inc-head h2{margin:0;font-size:clamp(28px,3.4vw,40px);font-weight:600;letter-spacing:-0.03em;line-height:1.12}
.pr-inc-head h2 span{color:#18648A}.pr-inc-head h2 em{font-style:normal;color:#E0987A}
.pr-inc-head p{margin:0;color:#4B5D69;font-size:17px;line-height:1.6}
.pr-mods{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.pr-mod>a,.pr-mod-team{display:flex;flex-direction:column;gap:12px;height:100%;padding:24px;border-radius:22px;background:#FFFFFF;border:1px solid #E4D9D2;text-decoration:none;color:#0E2A3B;transition:transform .25s cubic-bezier(.16,1,.3,1),box-shadow .25s ease-out,border-color .2s}
.pr-mod>a:hover{transform:translateY(-3px);box-shadow:0 18px 40px rgba(14,42,59,0.10);border-color:#D6CBC4;color:#0E2A3B}
.pr-mod-dark{grid-row:span 2}
.pr-mod-dark>a{background:#0E2A3B;border-color:#0E2A3B;color:#FFFFFF}.pr-mod-dark>a:hover{color:#FFFFFF;border-color:#0E2A3B}
.pr-mod-team{background:#F2E9E5;border-color:#F2E9E5}
.pr-mods>.pr-mod-team{grid-column:1/-1;flex-direction:row;align-items:center;gap:16px 24px;flex-wrap:wrap}
.pr-mod-top{display:flex;align-items:center;gap:12px}
.pr-mod-top i{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#EAF2F6;color:#18648A;flex:none}
.pr-mod-dark .pr-mod-top i{background:rgba(255,255,255,0.1);color:#F4C7B3}
.pr-mod-top strong{font-size:19px;font-weight:600;letter-spacing:-0.01em}
.pr-mod-what{color:#4B5D69;font-size:15.5px;line-height:1.55;text-wrap:pretty}
.pr-mod-dark .pr-mod-what{color:#DCE6EC;font-size:17px}
.pr-mod-list{display:flex;flex-direction:column;gap:8px;margin-top:2px}
.pr-mod-list span{display:flex;gap:8px;align-items:center;font-size:14.5px;color:#0E2A3B}
.pr-mod-list svg{color:#2F7D5B;flex:none}
.pr-mod-dark .pr-mod-list{margin-top:auto;padding-top:20px;border-top:1px solid rgba(255,255,255,0.14);gap:12px}
.pr-mod-dark .pr-mod-list span{color:#FFFFFF;font-size:15.5px}.pr-mod-dark .pr-mod-list svg{color:#9FD8BD}
.pr-mod-go{margin-top:auto;display:inline-flex;gap:6px;align-items:center;font-size:14.5px;font-weight:500;color:#18648A}
.pr-mod-dark .pr-mod-go{margin-top:12px;color:#F4C7B3}
@media (max-width:980px){.pr-mods{grid-template-columns:1fr 1fr}.pr-inc-head{grid-template-columns:1fr}}
@media (max-width:620px){.pr-mods{grid-template-columns:1fr}.pr-mod-dark{grid-row:auto}}`;

const CSS =
  'body{margin:0;background:#F9F4F0}\n:root{color-scheme:light}\n[id]{scroll-margin-top:24px}\nh1,h2,h3{text-wrap:balance}\np{text-wrap:pretty}\na,button,input,label{touch-action:manipulation;-webkit-tap-highlight-color:rgba(14,42,59,0.08)}\na,button{transition:background-color .15s ease-out,border-color .15s ease-out,color .15s ease-out}\nnav a:not([style*="background: #18648A"]):hover{text-decoration:underline}\n:is(a,button)[style*="background: #18648A"]:hover{background:#114E6C !important}\na[style*="border: 1px solid #D6CBC4"]:hover{background:#F2E9E5 !important;border-color:#0E2A3B !important}\nbutton[aria-expanded]:hover{color:#4B5D69 !important}\n.skip{position:absolute;left:-9999px;top:12px;z-index:10;background:#0E2A3B;color:#FFFFFF;padding:10px 16px;border-radius:999px;text-decoration:none}\n.skip:focus{left:16px}\n@media (prefers-reduced-motion:reduce){*{transition:none !important}}\n::selection{background:#0E2A3B;color:#FFFFFF}\n:focus-visible{outline:2px solid #0E2A3B;outline-offset:3px;border-radius:6px}\ninput{caret-color:#0E2A3B}\na{color:#0E2A3B}a:hover{color:#4B5D69}\n*{box-sizing:border-box}\nbutton{font:inherit;cursor:pointer}\n.wrap{width:100%;max-width:1200px;margin:0 auto;padding-left:clamp(16px,4vw,40px);padding-right:clamp(16px,4vw,40px)}\n@media (max-width:820px){.hide-sm{display:none !important}.navlinks{display:none !important}}\n.kn-item:hover,.kn-trigger:hover{background:#F2E9E5 !important}\n.show-sm{display:none}\n@media (max-width:820px){.navlinks,.hide-sm{display:none !important}.show-sm{display:flex !important}}\n/* motion */\n.kn-btn,.kn-ghost{transition:background-color .15s ease-out,border-color .15s ease-out,color .15s ease-out,transform .2s cubic-bezier(.16,1,.3,1),box-shadow .2s ease-out}\n.kn-btn:hover{transform:translateY(-1px);box-shadow:0 10px 22px rgba(24,100,138,0.22)}\n.kn-btn:active{transform:translateY(0);box-shadow:0 2px 6px rgba(24,100,138,0.18);transition-duration:.08s}\n.kn-ghost:hover{transform:translateY(-1px);box-shadow:0 8px 18px rgba(14,42,59,0.08)}\nli a > span[aria-hidden] svg{transition:transform .2s cubic-bezier(.16,1,.3,1)}\nli a:hover > span[aria-hidden] svg,li a:focus-visible > span[aria-hidden] svg{transform:translateX(3px)}\n.kn-card{transition:transform .25s cubic-bezier(.16,1,.3,1),box-shadow .25s ease-out}\n.kn-card:hover{transform:translateY(-3px);box-shadow:0 18px 40px rgba(14,42,59,0.10)}\nbutton[aria-expanded="true"] + *{animation:kn-open .3s cubic-bezier(.16,1,.3,1)}\n@keyframes kn-open{from{opacity:0;transform:translateY(-4px)}}\n[data-rv="pre"]{opacity:0;transform:translateY(14px)}\n[data-rv="in"]{opacity:1;transform:none;transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1)}\n@media (prefers-reduced-motion:reduce){[data-rv]{opacity:1 !important;transform:none !important}.kn-card:hover,.kn-btn:hover,.kn-ghost:hover,li a:hover > span[aria-hidden] svg{transform:none !important}button[aria-expanded="true"] + *{animation:none}}';

class Logic extends DCLogic {
  // Sections below the fold ease in as they enter. Visible by default; skipped under reduced motion.
  knReveal() {
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    var els = [].slice.call(document.querySelectorAll('[data-rv]'));
    var io = (this.knIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-rv', 'in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    ));
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.setAttribute('data-rv', 'pre');
        io.observe(el);
      }
    });
  }

  componentDidMount() {
    this.knReveal();
  }
  componentWillUnmount() {
    if (this.knIo) this.knIo.disconnect();
  }
  constructor(props) {
    super(props);
    this.state = { faq: 0, fee: '', cancels: '', share: 10, patients: '', mins: '' };
  }
  renderVals() {
    var self = this,
      st = this.state;
    var hf = "'Poppins', system-ui, sans-serif";
    var data = FAQ_PRECIOS;
    var faqs = data.map(function (f, i) {
      var open = st.faq === i;
      return {
        q: f[0],
        a: f[1],
        open: open,
        sign: open ? '−' : '+',
        pick: function () {
          self.setState({ faq: open ? -1 : i });
        },
      };
    });
    var fee = parseFloat(st.fee),
      cancels = parseFloat(st.cancels),
      patients = parseFloat(st.patients),
      mins = parseFloat(st.mins);
    var revOut = '—',
      hoursOut = '—';
    if (fee > 0 && cancels > 0)
      revOut = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(
        Math.round(fee * cancels * (st.share / 100) * 4.33),
      );
    if (patients > 0 && mins > 0)
      hoursOut = new Intl.NumberFormat('es-MX').format(Math.round((patients * mins * 4.33) / 60)) + ' h';
    return {
      hf: hf,
      faqs: faqs,
      fee: st.fee,
      cancels: st.cancels,
      share: st.share,
      patients: st.patients,
      mins: st.mins,
      shareLabel: st.share + '%',
      setFee: function (e) {
        self.setState({ fee: e.target.value });
      },
      setCancels: function (e) {
        self.setState({ cancels: e.target.value });
      },
      setShare: function (e) {
        self.setState({ share: parseInt(e.target.value, 10) || 0 });
      },
      setPatients: function (e) {
        self.setState({ patients: e.target.value });
      },
      setMins: function (e) {
        self.setState({ mins: e.target.value });
      },
      revOut: revOut,
      hoursOut: hoursOut,
    };
  }
}

export default class CostaPrecios extends Logic {
  render() {
    const v = this.renderVals() || {};
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: CSS + INC_CSS }} />{' '}
        <div
          style={{
            fontFamily: "'Poppins', system-ui, sans-serif",
            color: '#0E2A3B',
            background: '#F9F4F0',
            width: '100%',
            overflowX: 'hidden',
          }}
        >
          {' '}
          <a href={link('#contenido')} className={'skip'}>
            {'Saltar al contenido'}
          </a>{' '}
          <CostaEncabezado />{' '}
          <section id="contenido" className="wrap" style={{ paddingTop: '72px' }}>
            <h1 style={{ margin: 0, textAlign: 'center', fontSize: 'clamp(36px,5.6vw,65px)', lineHeight: '1.06', letterSpacing: '-0.03em', fontWeight: 600 }}>
              Un precio simple. <span style={{ color: '#18648A' }}>Todo Kensa incluido<span style={{ color: '#E0987A' }}>.</span></span>
            </h1>
            <p style={{ maxWidth: '720px', margin: '24px auto 0', textAlign: 'center', color: '#4B5D69', fontSize: '18px', lineHeight: 1.6 }}>
              Sin plazo forzoso, sin cobro por usuario y sin límite de citas. Pagas por consultorio o sucursal y tu equipo completo usa todo Kensa. Los cargos de Meta por WhatsApp se pagan aparte.
            </p>
            <div id="planes" style={{ scrollMarginTop: '24px', maxWidth: '1000px', margin: '40px auto 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '24px' }}>
              {[
                { name: 'Clínicas fundadoras', price: '$999', founder: true, description: 'Para las primeras clínicas que construyen Kensa con nosotros.', features: ['Todo Kensa, sin límites de citas ni cobro por usuario', '45 días gratis, contados desde que tu clínica está lista', 'Precio de fundador fijo mientras tu suscripción siga activa', 'Configuración personal: dejamos tus formatos y tu agenda listos', 'Línea directa con Emiliano, el fundador', 'Voz en lo que construimos después'], cta: 'Suscribirme por $999 al mes', pay: CHECKOUT.fundadora, trial: 'Empezar con 45 días gratis', trialHref: CONTACT.fundadora },
                { name: 'Estándar', price: '$1,499', founder: false, description: 'Recepción, médicos y dirección trabajan en un solo lugar.', features: ['Todo Kensa, sin límites de citas ni cobro por usuario', '14 días gratis, contados desde que tu clínica está lista', 'Todo tu equipo, sin cobro por usuario', 'Soporte por WhatsApp y correo', 'Sin plazo forzoso: cancela cuando quieras'], cta: 'Suscribirme por $1,499 al mes', pay: CHECKOUT.estandar, trial: 'Empezar con 14 días gratis', trialHref: CONTACT.prueba },
              ].map((plan) => (
                <section key={plan.name} className="kn-card" aria-label={plan.name} style={{ background: plan.founder ? '#F2E9E5' : '#FFFFFF', border: '1px solid #D6CBC4', borderRadius: '24px', padding: 'clamp(24px,4vw,36px)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                    <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 600 }}>{plan.name}</h2>
                    {plan.founder ? <span style={{ background: '#0E2A3B', color: '#FFFFFF', borderRadius: '999px', padding: '6px 12px', fontSize: '12px' }}>Solo 10 lugares</span> : null}
                  </div>
                  <p style={{ margin: 0 }}><strong style={{ fontSize: 'clamp(42px,5vw,56px)', fontWeight: 600, letterSpacing: '-0.04em' }}>{plan.price}</strong> <span style={{ fontSize: '15px' }}>MXN + IVA</span><span style={{ display: 'block', color: '#4B5D69', fontSize: '15px' }}>por consultorio, al mes</span></p>
                  <p style={{ margin: 0, color: '#4B5D69', lineHeight: 1.6 }}>{plan.description}</p>
                  <ul style={{ margin: 0, padding: '20px 0', listStyle: 'none', borderTop: '1px solid #DED3CD', display: 'grid', gap: '14px' }}>
                    {plan.features.map((feature) => <li key={feature} style={{ display: 'flex', gap: '10px', fontSize: '15px', lineHeight: 1.5 }}><span aria-hidden="true" style={{ color: '#18648A' }}>✓</span><span>{feature}</span></li>)}
                  </ul>
                  <a className={plan.founder ? 'kn-btn' : 'kn-ghost'} href={plan.pay} style={{ marginTop: 'auto', textDecoration: 'none', textAlign: 'center', fontSize: '15px', fontWeight: 500, padding: '14px 20px', borderRadius: '999px', background: plan.founder ? '#18648A' : '#FFFFFF', color: plan.founder ? '#FFFFFF' : '#0E2A3B', border: '1px solid ' + (plan.founder ? '#18648A' : '#D6CBC4') }}>{plan.cta}</a>
                  <a href={plan.trialHref} style={{ alignSelf: 'center', padding: '12px', fontSize: '15px', fontWeight: 500, color: '#18648A', textUnderlineOffset: '3px' }}>{plan.trial}</a>
                  {plan.founder ? <p style={{ margin: 0, fontSize: '13px', color: '#4B5D69', lineHeight: 1.5 }}>Disponible para las primeras 10 ubicaciones que continúen con una suscripción de pago después de su piloto. El precio se mantiene mientras la suscripción siga activa.</p> : null}
                </section>
              ))}
            </div>
            <p style={{ maxWidth: '760px', margin: '24px auto 0', textAlign: 'center', fontSize: '15px', lineHeight: 1.6, color: '#4B5D69' }}>Cada consultorio o sucursal es una ubicación física. Dos sucursales en Estándar pagan $2,998 MXN al mes + IVA. Todo el equipo de cada ubicación está incluido.</p>
          </section>
          <p id="cargos-whatsapp" className="wrap" style={{ maxWidth: '760px', margin: '10px auto 0', textAlign: 'center', fontSize: '13px', lineHeight: 1.5, color: '#5F707B' }}>
            <span aria-hidden="true" style={{ marginRight: '6px' }}>ⓘ</span>
            Los mensajes de WhatsApp los cobra Meta aparte, directo a tu clínica: unos $175–$550 MXN al mes con 350 visitas. Kensa no cobra comisión.{' '}
            <a href="#preguntas" style={{ color: '#18648A', textUnderlineOffset: '3px' }}>Más detalles</a>
          </p>
          <div id="calculadora" className={'wrap'} style={{ paddingTop: '48px', scrollMarginTop: '24px' }}>
            {' '}
            <section
              style={{
                background: '#0E2A3B',
                color: '#F7F2EF',
                borderRadius: '32px',
                padding: 'clamp(32px,5vw,56px)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '32px',
              }}
            >
              {' '}
              <div style={{ flex: '1 1 300px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {' '}
                <h2
                  style={{
                    margin: '0',
                    fontSize: 'clamp(26px,3vw,36px)',
                    lineHeight: '1.15',
                    letterSpacing: '-0.03em',
                    fontWeight: '600',
                  }}
                >
                  {'¿Cuánto se te va en cancelaciones?'}
                </h2>{' '}
                <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.5', color: '#DCE6EC' }}>
                  {'Es una estimación con tus datos, no una promesa.'}
                </p>{' '}
              </div>{' '}
              <div
                style={{
                  flex: '2 1 480px',
                  minWidth: '0',
                  background: '#FFFFFF',
                  color: '#0E2A3B',
                  borderRadius: '20px',
                  padding: '24px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                  gap: '12px',
                }}
              >
                {' '}
                <label
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: '#4B5D69' }}
                >
                  {'Costo de consulta (MXN)'}
                  <input
                    type={'number'}
                    name={'costo'}
                    inputMode={'decimal'}
                    autoComplete={'off'}
                    placeholder={'Ej. 800…'}
                    value={v.fee ?? ''}
                    onChange={v.setFee}
                    style={{
                      font: 'inherit',
                      fontSize: '16px',
                      padding: '12px 14px',
                      border: '1px solid #D6CBC4',
                      borderRadius: '12px',
                      color: '#0E2A3B',
                    }}
                  />
                </label>{' '}
                <label
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: '#4B5D69' }}
                >
                  {'Cancelaciones por semana'}
                  <input
                    type={'number'}
                    name={'cancelaciones'}
                    inputMode={'numeric'}
                    autoComplete={'off'}
                    placeholder={'Ej. 6…'}
                    value={v.cancels ?? ''}
                    onChange={v.setCancels}
                    style={{
                      font: 'inherit',
                      fontSize: '16px',
                      padding: '12px 14px',
                      border: '1px solid #D6CBC4',
                      borderRadius: '12px',
                      color: '#0E2A3B',
                    }}
                  />
                </label>{' '}
                <label
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: '#4B5D69' }}
                >
                  {'Cuántas podrías volver a ocupar: '}
                  {v.shareLabel}
                  <input
                    type={'range'}
                    name={'ocupacion'}
                    min={'0'}
                    max={'100'}
                    step={'5'}
                    value={v.share ?? ''}
                    onChange={v.setShare}
                    style={{ width: '100%', accentColor: '#18648A', marginTop: '12px' }}
                  />
                </label>{' '}
                <label
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: '#4B5D69' }}
                >
                  {'Pacientes por semana'}
                  <input
                    type={'number'}
                    name={'pacientes'}
                    inputMode={'numeric'}
                    autoComplete={'off'}
                    placeholder={'Ej. 80…'}
                    value={v.patients ?? ''}
                    onChange={v.setPatients}
                    style={{
                      font: 'inherit',
                      fontSize: '16px',
                      padding: '12px 14px',
                      border: '1px solid #D6CBC4',
                      borderRadius: '12px',
                      color: '#0E2A3B',
                    }}
                  />
                </label>{' '}
                <label
                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: '#4B5D69' }}
                >
                  {'Minutos de papeleo por paciente'}
                  <input
                    type={'number'}
                    name={'minutos'}
                    inputMode={'numeric'}
                    autoComplete={'off'}
                    placeholder={'Ej. 10…'}
                    value={v.mins ?? ''}
                    onChange={v.setMins}
                    style={{
                      font: 'inherit',
                      fontSize: '16px',
                      padding: '12px 14px',
                      border: '1px solid #D6CBC4',
                      borderRadius: '12px',
                      color: '#0E2A3B',
                    }}
                  />
                </label>{' '}
                <div
                  style={{
                    background: '#F6F6F6',
                    borderRadius: '14px',
                    padding: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span style={{ fontSize: '12px', color: '#4B5D69' }}>{'Ingreso que podrías recuperar al mes'}</span>
                  <span
                    aria-live={'polite'}
                    style={{ fontSize: '26px', fontWeight: '600', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {v.revOut}
                  </span>
                </div>{' '}
                <div
                  style={{
                    background: '#F6F6F6',
                    borderRadius: '14px',
                    padding: '14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span style={{ fontSize: '12px', color: '#4B5D69' }}>{'Horas al mes que hoy se van en papeleo'}</span>
                  <span
                    aria-live={'polite'}
                    style={{ fontSize: '26px', fontWeight: '600', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {v.hoursOut}
                  </span>
                </div>{' '}
              </div>{' '}
            </section>{' '}
          </div>{' '}
          <section className="wrap pr-inc" aria-labelledby="incluye-kensa" data-rv="1" style={{ paddingTop: '96px' }}>
            <div className="pr-inc-head">
              <h2 id="incluye-kensa">Los cinco módulos, <span>en cualquier plan</span><em>.</em></h2>
              <p>No hay paquetes ni funciones que se cobren aparte. Cada consultorio o sucursal tiene Kensa completo.</p>
            </div>
            <ul className="pr-mods">
              {INCLUDED.map(([name, href, icon, what, items]) => (
                <li key={name} className={name === 'Kensa Contigo' ? 'pr-mod pr-mod-dark' : 'pr-mod'}>
                  <a href={link(href)}>
                    <span className="pr-mod-top"><i aria-hidden="true"><NavIcon name={icon} size={20} /></i><strong>{name}{name === 'Kensa Contigo' && <NewBadge dark />}</strong></span>
                    <span className="pr-mod-what">{what}</span>
                    <span className="pr-mod-list">{items.map((t) => <span key={t}><NavIcon name="check" size={14} />{t}</span>)}</span>
                    <span className="pr-mod-go">Ver {name.replace('Kensa ', '')}<NavIcon name="send" size={13} /></span>
                  </a>
                </li>
              ))}
              <li className="pr-mod-team">
                <span className="pr-mod-top"><i aria-hidden="true"><NavIcon name="users" size={20} /></i><strong>Para todo tu equipo</strong></span>
                <span className="pr-mod-what">Recepción, doctores y administración, cada quien con su acceso. Sin cobro por usuario.</span>
              </li>
            </ul>
          </section>
          <section id="preguntas" data-rv={'1'} className={'wrap'} style={{ paddingTop: '96px' }}>
            {' '}
            <div style={{ maxWidth: '820px', margin: '0 auto' }}>
              {' '}
              <h2
                style={{
                  margin: '0',
                  textAlign: 'center',
                  fontSize: 'clamp(30px,3.6vw,44px)',
                  letterSpacing: '-0.03em',
                  fontWeight: '600',
                }}
              >
                {'Preguntas frecuentes'}
              </h2>{' '}
              <div style={{ marginTop: '32px' }}>
                {' '}
                {(v.faqs || []).map((f, $index) => (
                  <React.Fragment key={$index}>
                    {' '}
                    <div style={{ borderBottom: '1px solid #E8DFDA' }}>
                      {' '}
                      <button
                        type={'button'}
                        onClick={f?.pick}
                        aria-expanded={f?.open}
                        style={{
                          width: '100%',
                          background: 'transparent',
                          border: '0',
                          padding: '20px 0',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '16px',
                          textAlign: 'left',
                          color: '#0E2A3B',
                          fontSize: '17px',
                          fontWeight: '500',
                        }}
                      >
                        {f?.q}
                        <span aria-hidden={'true'}>{f?.sign}</span>
                      </button>{' '}
                      <p
                        hidden={!f?.open}
                        style={{ maxWidth: '68ch',                           margin: '0',
                          padding: '0 0 20px',
                          fontSize: '15px',
                          lineHeight: '1.6',
                          color: '#4B5D69',
                        }}
                      >
                        {f?.a}
                      </p>{' '}
                    </div>{' '}
                  </React.Fragment>
                ))}{' '}
              </div>{' '}
            </div>{' '}
          </section>{' '}
          <div id={'demo'} data-rv={'1'} className={'wrap'} style={{ paddingTop: '96px' }}>
            {' '}
            <section
              style={{
                background: '#F2E9E5',
                borderRadius: '32px',
                padding: 'clamp(48px,7vw,72px) clamp(20px,5vw,64px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              {' '}
              <h2
                style={{ margin: '0', fontSize: 'clamp(30px,4vw,48px)', letterSpacing: '-0.03em', fontWeight: '600' }}
              >
                {'Prueba 14 días gratis'}
                <span style={{ color: '#E0987A' }}>{'.'}</span>
              </h2>{' '}
              <p style={{ margin: '14px 0 0', color: '#4B5D69', fontSize: '17px', lineHeight: 1.6, maxWidth: '44ch' }}>Te ayudamos a configurarlo con tus horarios y tus formatos. Nada llega a pacientes reales hasta que tú activas.</p>
              <a
                className={'kn-btn'}
                href={TRIAL}
                style={{
                  marginTop: '24px',
                  textDecoration: 'none',
                  fontWeight: '500',
                  fontSize: '16px',
                  padding: '15px 26px',
                  borderRadius: '999px',
                  background: '#18648A',
                  color: '#FFFFFF',
                }}
              >
                {'Empezar mi prueba'}
              </a>{' '}
            <WaNote k="precios" where="precios-cierre" />
            </section>{' '}
          </div>{' '}
          <CostaPiePagina />{' '}
        </div>{' '}
      </>
    );
  }
}
