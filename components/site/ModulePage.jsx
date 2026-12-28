'use client';
// One page per Kensa module (Contigo, Responde, Agenda, Formatos, Expedientes), built from the
// module's entry in lib/modules.js. Same visual language as the home page: centered hero with
// the arc and soft glow, floating UI chips, cream cards, navy bands. Every section is short:
// a heading, one sentence, and a picture-like vignette instead of paragraphs.
//
// Section order follows Trigger → Smart Automation → Clean Outcome → Low-Lift Proof:
// hero, before/after, features, the flow in three steps, objections, proof band, FAQ, CTA.
import React from 'react';
import CostaShell from './CostaShell';
import DemoVideo from './DemoVideo';
import { NavIcon } from './navIcons';
import { link } from '@/lib/dc';
import { whatsapp } from '@/lib/contact';

export const TRIAL = '/contacto/?interes=prueba';

const CSS = `
.mp{color:#0E2A3B}
.mp h1,.mp h2,.mp h3{text-wrap:balance}
.mp p,.mp li,.mp small{text-wrap:pretty}
.mp-hero{position:relative;text-align:center;padding:clamp(40px,6vw,88px) 0 0;isolation:isolate}
.mp-hero__arc{position:absolute;left:50%;top:40px;width:1480px;height:1480px;margin-left:-740px;border-radius:50%;border:1px solid rgba(24,100,138,.16);pointer-events:none;z-index:-1;-webkit-mask-image:linear-gradient(to bottom,#000 0,#000 30%,transparent 48%);mask-image:linear-gradient(to bottom,#000 0,#000 30%,transparent 48%)}
.mp-hero__glow{position:absolute;left:-40vw;right:-40vw;top:-120px;bottom:0;z-index:-2;pointer-events:none;background:radial-gradient(820px 460px at 50% 170px,rgba(224,152,122,.15),rgba(249,244,240,0) 72%),radial-gradient(900px 420px at 50% 640px,rgba(24,100,138,.07),rgba(249,244,240,0) 72%)}
.mp-crumbs{display:flex;justify-content:center;gap:8px;margin:0 0 22px;font-size:14px;color:#4B5D69}
.mp-crumbs a{color:#4B5D69}
.mp-hero h1{margin:0 auto;max-width:900px;font-size:clamp(36px,5vw,62px);line-height:1.05;letter-spacing:-.035em;font-weight:600}
.mp-hero h1 span{color:#18648A}
.mp-hero h1 em{font-style:normal;color:#E0987A}
.mp-lead{margin:22px auto 0;max-width:640px;font-size:18px;line-height:1.65;color:#33495A}
.mp-ctas{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:30px}
.mp-btn{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-size:15px;font-weight:500;padding:13px 22px;border-radius:999px;background:#18648A;color:#FFFFFF;transition:background-color .15s ease-out,transform .2s cubic-bezier(.16,1,.3,1),box-shadow .2s ease-out}
.mp-btn:hover{background:#114E6C;color:#FFFFFF;transform:translateY(-1px);box-shadow:0 10px 22px rgba(24,100,138,.22)}
.mp-ghost{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-size:15px;font-weight:500;padding:12px 20px;border-radius:999px;background:#FFFFFF;color:#0E2A3B;border:1px solid #D6CBC4;transition:background-color .15s ease-out,border-color .15s ease-out}
.mp-ghost:hover{background:#F2E9E5;border-color:#0E2A3B;color:#0E2A3B}
.mp-small{margin:14px 0 0;font-size:13px;color:#4B5D69}
.mp-stage{position:relative;margin:56px auto 0;max-width:1000px}
.mp-chip{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;background:#FFFFFF;border:1px solid #E8DFDA;border-radius:14px;padding:10px 14px;font-size:13px;line-height:1.35;color:#0E2A3B;text-align:left;box-shadow:0 14px 32px rgba(14,42,59,.10);white-space:nowrap;animation:mp-arrive .7s cubic-bezier(.16,1,.3,1) both}
.mp-chip small{display:block;font-size:11px;color:#4B5D69}
.mp-chip i{flex:0 0 28px;height:28px;border-radius:9px;display:grid;place-items:center;font-style:normal}
.mp-chip b{margin-left:6px;border-radius:999px;padding:1px 7px;font-size:11px;font-weight:600;color:#FFFFFF;background:#9E4A29}
.t-blue i{background:#E3EEF4;color:#18648A}.t-coral i{background:#FBEDE6;color:#9E4A29}.t-green i{background:#E6F2EC;color:#1F6B45}
@keyframes mp-arrive{from{opacity:0;transform:translateY(12px) scale(.97)}}
.mp-slot{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;min-height:100%;border:1.5px dashed #C9B8AE;border-radius:20px;background:rgba(255,255,255,.6);padding:24px;text-align:center;color:#33495A;font-size:13px;line-height:1.5}
.mp-slot strong{font-size:12px;font-weight:600;color:#7A4D00}
.mp-slot span{max-width:46ch}
.mp-stage .mp-slot{aspect-ratio:16/9;border:1px solid #EADFD8;border-radius:32px;background:linear-gradient(160deg,#FFFFFF 0%,#F1E7E1 100%);box-shadow:0 30px 80px rgba(14,42,59,.08)}
.mp-trust{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 0;margin:28px auto 0;padding:0;list-style:none;font-size:14px;color:#4B5D69}
.mp-trust li{display:flex;align-items:center}
.mp-trust li+li::before{content:"/";margin:0 14px;color:#C9B8AE}
.mp-sec{padding-top:clamp(80px,10vw,128px)}
.mp-h2{margin:0;font-size:clamp(30px,3.8vw,46px);line-height:1.08;letter-spacing:-.03em;font-weight:600}
.mp-h2 span{color:#18648A}
.mp-h2 em{font-style:normal;color:#E0987A}
.mp-sub{margin:14px 0 0;max-width:560px;font-size:17px;line-height:1.65;color:#4B5D69}
.mp-ba{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;margin-top:40px}
@media (min-width:860px){.mp-ba{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.mp-ba>div{border-radius:24px;padding:clamp(24px,3.5vw,36px)}
.mp-ba__before{background:#F2E9E5}
.mp-ba__after{background:#0E2A3B;color:#F7F2EF}
.mp-ba h3{margin:0 0 18px;font-size:20px;font-weight:600}
.mp-ba ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px}
.mp-ba li{display:flex;gap:12px;align-items:flex-start;font-size:16px;line-height:1.55}
.mp-ba__before li{color:#33495A}
.mp-ba__before li::before{content:"";flex:0 0 8px;height:8px;margin-top:9px;border-radius:50%;background:#C9A08C}
.mp-ba__after li{color:#DCE6EC}
.mp-ba__after svg{flex:0 0 20px;margin-top:3px;color:#8FD3B0}
.mp-feats{display:flex;flex-direction:column;gap:clamp(56px,8vw,96px);margin-top:56px}
.mp-feat{display:grid;grid-template-columns:minmax(0,1fr);gap:28px 64px;align-items:center}
@media (min-width:900px){.mp-feat{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}.mp-feat:nth-child(even)>:first-child{order:2}}
.mp-feat h3{margin:0;font-size:clamp(24px,2.6vw,32px);line-height:1.15;letter-spacing:-.02em;font-weight:600}
.mp-feat p{margin:14px 0 0;font-size:17px;line-height:1.65;color:#4B5D69;max-width:30em}
.mp-pills{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 0;padding:0;list-style:none}
.mp-pills li{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:#FFFFFF;border:1px solid #E8DFDA;font-size:13px;color:#33495A}
.mp-pills svg{color:#18648A}
.mp-vig{position:relative;border-radius:28px;padding:clamp(20px,3vw,32px);background:radial-gradient(120% 90% at 100% 0%,#F6DCCD 0%,rgba(246,220,205,0) 60%),radial-gradient(100% 80% at 0% 100%,#D9E7F0 0%,rgba(217,231,240,0) 60%),#F7F1ED;min-height:320px;display:flex;flex-direction:column;justify-content:center;gap:12px}
.mp-vig .mp-card{position:relative;background:#FFFFFF;border:1px solid #E8DFDA;border-radius:16px;padding:14px 16px;box-shadow:0 10px 26px rgba(14,42,59,.07);display:flex;align-items:center;gap:12px;font-size:14px;line-height:1.4;max-width:420px}
.mp-vig .mp-card:nth-child(2){margin-left:clamp(0px,6%,48px)}
.mp-vig .mp-card:nth-child(3){margin-left:clamp(0px,12%,96px)}
.mp-vig .mp-card small{display:block;font-size:12px;color:#4B5D69}
.mp-vig .mp-card i{flex:0 0 34px;height:34px;border-radius:10px;display:grid;place-items:center;font-style:normal}
.mp-vig .mp-card .mp-tag{margin-left:auto;flex:0 0 auto;font-size:12px;font-weight:500;padding:3px 9px;border-radius:999px}
.tag-coral{background:#FBEDE6;color:#9E4A29}.tag-green{background:#E6F2EC;color:#1F6B45}.tag-blue{background:#E3EEF4;color:#18648A}
.mp-shot{margin:6px 0 0;font-size:12px;color:#4B5D69}
.mp-shot b{font-weight:600;color:#7A4D00}
.mp-flow{list-style:none;margin:48px 0 0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:16px;counter-reset:mp}
@media (min-width:900px){.mp-flow{grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}}
.mp-flow li{position:relative;display:grid;grid-template-columns:44px minmax(0,1fr);grid-template-rows:auto 1fr;gap:4px 16px;align-items:start;background:#FFFFFF;border:1px solid #E8DFDA;border-radius:22px;padding:24px}
.mp-flow li i{grid-row:span 2;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;font-style:normal}
.mp-flow li:nth-child(1) i{background:#FBEDE6;color:#9E4A29}.mp-flow li:nth-child(2) i{background:#E3EEF4;color:#18648A}.mp-flow li:nth-child(3) i{background:#E6F2EC;color:#1F6B45}
.mp-flow h3{margin:10px 0 0;font-size:19px;line-height:1.3;font-weight:600}
.mp-flow p{grid-column:2;margin:6px 0 0;font-size:15px;line-height:1.6;color:#4B5D69}
@media (min-width:900px){.mp-flow li:not(:last-child)::after{content:"";position:absolute;top:50%;left:calc(100% + 1px);width:24px;height:2px;transform:translateY(-50%);background:#D6CBC4}}
.mp-mods{list-style:none;margin:40px 0 0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@media (min-width:860px){.mp-mods{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mp-mods a{display:flex;align-items:center;gap:16px;padding:20px;border-radius:20px;background:#FFFFFF;border:1px solid #E8DFDA;text-decoration:none;color:#0E2A3B;transition:background-color .15s ease-out,border-color .15s ease-out}
.mp-mods a:hover{background:#F2E9E5;border-color:#D6CBC4}
.mp-mods i{flex:0 0 48px;height:48px;border-radius:14px;display:grid;place-items:center;background:#E3EEF4;color:#18648A;font-style:normal}
.mp-mods a>span{flex:1;min-width:0}
.mp-mods b{display:block;font-size:17px;font-weight:600}
.mp-mods a>span>span{display:block;margin-top:4px;font-size:15px;line-height:1.55;color:#4B5D69}
.mp-mods svg{flex:0 0 auto;color:#4B5D69}
.mp-obj{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;margin-top:40px}
@media (min-width:860px){.mp-obj{grid-template-columns:repeat(3,minmax(0,1fr))}}
.mp-obj>div{border-top:2px solid #0E2A3B;padding-top:20px}
.mp-obj h3{margin:0;font-size:19px;line-height:1.35;font-weight:600}
.mp-obj p{margin:10px 0 0;font-size:15px;line-height:1.65;color:#4B5D69}
.mp-proof{display:grid;grid-template-columns:minmax(0,1fr);gap:32px 64px;border-radius:32px;background:#0E2A3B;color:#F7F2EF;padding:clamp(32px,5vw,64px)}
@media (min-width:960px){.mp-proof{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}}
.mp-proof .mp-h2{color:#FFFFFF}.mp-proof .mp-h2 em{color:#F2C4AE}
.mp-proof .mp-sub{color:#DCE6EC}
.mp-proof ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.mp-proof li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:16px;padding:20px 0;border-top:1px solid rgba(220,230,236,.2)}
.mp-proof li:first-child{border-top:0;padding-top:0}
.mp-proof li>span{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,.08);color:#F2C4AE;font-weight:600}
.mp-proof h3{margin:0;font-size:18px;font-weight:600;color:#FFFFFF}
.mp-proof p{margin:6px 0 8px;font-size:15px;line-height:1.6;color:#DCE6EC}
.mp-proof a{color:#FFFFFF;font-size:15px;font-weight:500;text-underline-offset:3px}
.mp-faq{display:grid;grid-template-columns:minmax(0,1fr);gap:24px 72px}
@media (min-width:900px){.mp-faq{grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr)}}
.mp-faq details{border-top:1px solid #E8DFDA}
.mp-faq details:last-child{border-bottom:1px solid #E8DFDA}
.mp-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:16px;padding:20px 0;font-size:17px;font-weight:500}
.mp-faq summary::-webkit-details-marker{display:none}
.mp-faq summary::after{content:"+";color:#4B5D69;font-weight:400}
.mp-faq details[open] summary::after{content:"−"}
.mp-faq details p{margin:0;padding:0 0 20px;font-size:15px;line-height:1.65;color:#4B5D69}
.mp-note{margin:20px 0 0;font-size:14px;line-height:1.6;color:#4B5D69;max-width:32em}
.mp-end{position:relative;text-align:center;padding:clamp(80px,10vw,128px) 0 clamp(80px,9vw,112px);isolation:isolate;overflow:hidden}
.mp-end::before{content:"";position:absolute;left:50%;top:40px;width:1200px;height:1200px;margin-left:-600px;border-radius:50%;border:1px solid rgba(24,100,138,.16);z-index:-1;-webkit-mask-image:linear-gradient(to bottom,#000 0,#000 18%,transparent 34%);mask-image:linear-gradient(to bottom,#000 0,#000 18%,transparent 34%)}
.mp-end .mp-h2{max-width:760px;margin:0 auto}
.mp-related{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:36px 0 0;padding:0;list-style:none}
.mp-related a{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;background:#FFFFFF;border:1px solid #E8DFDA;text-decoration:none;color:#0E2A3B;font-size:14px}
.mp-related a:hover{background:#F2E9E5}
.mp-related svg{color:#18648A}
@media (max-width:1100px){.mp-chip.c-far{display:none}}
@media (max-width:1180px){.mp-chip.c-0{left:-12px!important}}
@media (max-width:760px){.mp-chip{position:static;margin:10px auto 0;width:max-content;max-width:100%;white-space:normal}.mp-stage{display:flex;flex-direction:column}.mp-chip{box-shadow:none}.mp-stage .mp-slot{order:-1}.mp-chip.c-far{display:flex}.mp-lead{font-size:16px}.mp-trust{flex-direction:column;align-items:center}.mp-trust li+li::before{display:none}.mp-vig .mp-card:nth-child(n){margin-left:0}}
@media (prefers-reduced-motion:reduce){.mp-chip{animation:none}.mp-btn:hover{transform:none}}
`;

const SHOT_CSS = `.mp-media{position:relative}
.has-phone .mp-chip:nth-of-type(4){display:none}
.has-phone + .mp-trust{margin-top:64px}
.mp-win{position:relative;border-radius:18px;background:#FFFFFF;border:1px solid #E4D9D2;box-shadow:0 40px 90px -20px rgba(14,42,59,.22),0 12px 28px rgba(14,42,59,.06);overflow:hidden}
.mp-win__bar{display:flex;align-items:center;gap:6px;height:30px;padding:0 14px;background:#F6F1EE;border-bottom:1px solid #EDE4DE}
.mp-win__bar i{width:9px;height:9px;border-radius:50%;background:#DCCFC7}
.mp-win__bar span{margin-left:12px;flex:0 1 260px;height:16px;border-radius:6px;background:#FFFFFF;border:1px solid #EDE4DE;font-size:10px;line-height:14px;color:#56656F;padding:0 8px;overflow:hidden;white-space:nowrap}
.mp-win img,.mp-shotcard img,.mp-phone img,.mp-framed img{display:block;width:100%;height:auto}
.mp-phone{position:absolute;z-index:3;right:-3%;bottom:-9%;width:clamp(120px,21%,220px);padding:7px;border-radius:34px;background:#0E2A3B;box-shadow:0 36px 70px -16px rgba(14,42,59,.45)}
.mp-phone img{border-radius:27px}
.mp-phone.is-framed{padding:0;background:none;box-shadow:none;filter:drop-shadow(0 30px 40px rgba(14,42,59,.28))}
.mp-phone.is-framed img{border-radius:0}
.mp-shot-wrap{position:relative;border-radius:28px;padding:clamp(20px,3.4vw,40px);background:radial-gradient(120% 90% at 100% 0%,#F6DCCD 0%,rgba(246,220,205,0) 60%),radial-gradient(100% 80% at 0% 100%,#D9E7F0 0%,rgba(217,231,240,0) 60%),#F7F1ED;display:flex;justify-content:center;align-items:center;overflow:hidden}
.mp-shotcard{border-radius:14px;overflow:hidden;background:#FFFFFF;border:1px solid #E4D9D2;box-shadow:0 16px 30px -10px rgba(14,42,59,.16)}
.k-crop{justify-content:flex-start;padding-right:0;padding-bottom:0;align-items:flex-end}
.k-crop .mp-shotcard{flex:none;width:128%;border-radius:14px 0 0 0;border-right:0;border-bottom:0}
.k-panel .mp-shotcard{width:min(100%,330px)}
.k-panel{max-height:520px;align-items:flex-start}
.k-panel .mp-shotcard{-webkit-mask-image:linear-gradient(#000 78%,transparent);mask-image:linear-gradient(#000 78%,transparent)}
.k-phone .mp-phone,.k-framed .mp-phone{position:static;width:min(62%,250px)}
.k-framed{padding-bottom:0;align-items:flex-end;max-height:520px}
.k-framed .mp-phone{width:min(56%,240px);margin-bottom:-28%}
@media (max-width:760px){.mp-stage .mp-media{order:-1;margin-bottom:28px}.mp-phone{right:2%;bottom:-6%;width:26%;padding:4px;border-radius:20px}.mp-phone img{border-radius:16px}.mp-win__bar{height:22px}.mp-win__bar span{display:none}}
`;

const POS = [
  { left: '-84px', top: '50%' },
  { right: '-32px', top: '8%' },
  { left: '-36px', bottom: '14%' },
  { right: '-24px', bottom: '10%' },
];

function Chip({ c, i }) {
  return (
    <div className={`mp-chip c-${i} t-${c.tone || 'blue'}${i > 1 ? ' c-far' : ''}`} aria-hidden="true" style={{ ...POS[i], animationDelay: `${0.15 + i * 0.12}s` }}>
      <i><NavIcon name={c.icon} size={15} /></i>
      <span>
        {c.small ? <small>{c.small}</small> : null}
        {c.text}
        {c.badge ? <b>{c.badge}</b> : null}
      </span>
    </div>
  );
}

function Slot({ shot }) {
  return (
    <div className="mp-slot" role="img" aria-label={`Imagen pendiente: ${shot.what}`} data-shot-frame={shot.frame} data-shot-mockup={shot.mockup}>
      <strong>Imagen pendiente</strong>
      <span>{shot.what}</span>
      <span>Tablero: {shot.frame} · shots.so: {shot.mockup}</span>
    </div>
  );
}


function Phone({ img, className = '' }) {
  return (
    <div className={`mp-phone${img.framed ? ' is-framed' : ''} ${className}`}>
      <img src={img.src} width={img.w} height={img.h} alt={img.alt} loading="lazy" decoding="async" />
    </div>
  );
}

function Hero({ hero }) {
  if (!hero.img) return <Slot shot={hero} />;
  const i = hero.img;
  return (
    <div className="mp-media">
      <figure className="mp-win" style={{ margin: 0 }}>
        <div className="mp-win__bar" aria-hidden="true"><i /><i /><i /><span>{hero.url || 'app.holakensa.com'}</span></div>
        <img src={i.src} width={i.w} height={i.h} alt={i.alt} fetchPriority="high" decoding="async" sizes="(max-width: 1040px) 100vw, 1000px" />
      </figure>
      {hero.phone ? <Phone img={hero.phone} /> : null}
    </div>
  );
}

function Shot({ img }) {
  const k = img.kind;
  return (
    <div className={`mp-shot-wrap k-${k}`}>
      {k === 'phone' || k === 'framed' ? (
        <Phone img={img} />
      ) : (
        <div className="mp-shotcard">
          <img src={img.src} width={img.w} height={img.h} alt={img.alt} loading="lazy" decoding="async" />
        </div>
      )}
    </div>
  );
}

function Vignette({ f }) {
  return (
    <div>
      <div className="mp-vig" aria-hidden="true">
        {f.cards.map((c) => (
          <div className="mp-card" key={c.text}>
            <i className={`tag-${c.tone || 'blue'}`}><NavIcon name={c.icon} size={18} /></i>
            <span>
              {c.text}
              {c.small ? <small>{c.small}</small> : null}
            </span>
            {c.tag ? <span className={`mp-tag tag-${c.tagTone || 'green'}`}>{c.tag}</span> : null}
          </div>
        ))}
      </div>
      <p className="mp-shot"><b>Captura:</b> {f.shot}</p>
    </div>
  );
}

export default function ModulePage({ m }) {
  return (
    <CostaShell>
      <style dangerouslySetInnerHTML={{ __html: CSS + SHOT_CSS }} />
      <div className="mp">
        <div className="wrap">
          <section className="mp-hero" aria-labelledby="mp-h1">
            <div className="mp-hero__glow" aria-hidden="true" />
            <div className="mp-hero__arc" aria-hidden="true" />
            <nav className="mp-crumbs" aria-label="Migas de pan"><a href={m.crumb ? m.crumb[1] : '/funciones/'}>{m.crumb ? m.crumb[0] : 'Producto'}</a><span aria-hidden="true">/</span><span>{m.name}</span></nav>
            <h1 id="mp-h1">
              {m.h1[0]} <span>{m.h1[1]}</span><em>.</em>
            </h1>
            <p className="mp-lead">{m.lead}</p>
            <div className="mp-ctas">
              <a className="mp-btn" href={TRIAL}>Prueba 14 días gratis</a>
              {m.secondary ? (
                <a className="mp-ghost" href={m.secondary.href} {...(m.secondary.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{m.secondary.label}</a>
              ) : (
                <a className="mp-ghost" href="/contacto/?interes=demo">Ver una demo</a>
              )}
            </div>
            <p className="mp-small">14 días gratis, o 45 si eres clínica fundadora. Te ayudamos a configurarlo.</p>
            <div className={`mp-stage${m.hero.phone ? ' has-phone' : ''}`}>
              {m.chips.map((c, i) => <Chip c={c} i={i} key={c.text} />)}
              <Hero hero={m.hero} />
            </div>
            <ul className="mp-trust">
              {m.trust.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>

          {m.ba ? (
          <section className="mp-sec" aria-labelledby="mp-ba" data-rv="1">
            <h2 id="mp-ba" className="mp-h2">{m.ba.title[0]} <span>{m.ba.title[1]}</span><em>.</em></h2>
            <div className="mp-ba">
              <div className="mp-ba__before">
                <h3>Hoy</h3>
                <ul>{m.ba.before.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className="mp-ba__after">
                <h3>{m.afterTitle || `Con ${m.name}`}</h3>
                <ul>
                  {m.ba.after.map((t) => (
                    <li key={t}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
          ) : null}

          <section className="mp-sec" aria-labelledby="mp-feats">
            <h2 id="mp-feats" className="mp-h2" data-rv="1">{m.featsTitle[0]} <span>{m.featsTitle[1]}</span><em>.</em></h2>
            <div className="mp-feats">
              {m.feats.map((f) => (
                <article className="mp-feat" key={f.h} data-rv="1">
                  <div>
                    <h3>{f.h}</h3>
                    <p>{f.p}</p>
                    <ul className="mp-pills">
                      {f.pills.map((p) => (
                        <li key={p}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>{p}</li>
                      ))}
                    </ul>
                  </div>
                  {f.img ? <Shot img={f.img} /> : <Vignette f={f} />}
                </article>
              ))}
            </div>
          </section>

          <section className="mp-sec" aria-labelledby="mp-flow" data-rv="1">
            <h2 id="mp-flow" className="mp-h2">Así pasa, <span>paso a paso</span><em>.</em></h2>
            <ol className="mp-flow">
              {m.flow.map(([icon, h, p]) => (
                <li key={h}>
                  <i><NavIcon name={icon} size={22} /></i>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
            {m.video ? <DemoVideo id={m.video} style={{ marginTop: '40px' }} /> : null}
          </section>


          {m.modules ? (
            <section className="mp-sec" aria-labelledby="mp-mods" data-rv="1">
              <h2 id="mp-mods" className="mp-h2">Los módulos <span>que lo hacen</span><em>.</em></h2>
              <ul className="mp-mods">
                {m.modules.map(([name, href, icon, what]) => (
                  <li key={name}>
                    <a href={link(href)}>
                      <i><NavIcon name={icon} size={22} /></i>
                      <span><b>{name}</b><span>{what}</span></span>
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {m.objections ? (
          <section className="mp-sec" aria-labelledby="mp-obj" data-rv="1">
            <h2 id="mp-obj" className="mp-h2">Lo que nos <span>preguntan primero</span><em>.</em></h2>
            <div className="mp-obj">
              {m.objections.map(([q, a]) => (
                <div key={q}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </section>
          ) : null}

          <section className="mp-sec" aria-labelledby="mp-proof" data-rv="1">
            <div className="mp-proof">
              <div>
                <h2 id="mp-proof" className="mp-h2">Compruébalo <em>sin compromiso.</em></h2>
                <p className="mp-sub">Míralo funcionar antes de decidir, con tus propios datos.</p>
              </div>
              <ol>
                {m.proof.map(([h, p, label, href], i) => (
                  <li key={h}>
                    <span>{i + 1}</span>
                    <div>
                      <h3>{h}</h3>
                      <p>{p}</p>
                      <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{label}</a>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="mp-sec" aria-labelledby="mp-faq">
            <div className="mp-faq">
              <div>
                <h2 id="mp-faq" className="mp-h2">Preguntas frecuentes</h2>
                {m.note ? <p className="mp-note">{m.note}</p> : null}
              </div>
              <div>
                {m.faqs.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="mp-end" aria-labelledby="mp-end">
            <h2 id="mp-end" className="mp-h2">Prueba 14 días gratis. <span>Te ayudamos a configurarlo</span><em>.</em></h2>
            <div className="mp-ctas">
              <a className="mp-btn" href={TRIAL}>Empezar mi prueba</a>
              <a className="mp-ghost" href={whatsapp(m.wa || 'funciones')} target="_blank" rel="noopener">Pregúntanos por WhatsApp</a>
            </div>
            <ul className="mp-related" aria-label="Otros módulos de Kensa">
              {m.related.map(([name, href, icon]) => (
                <li key={name}><a href={link(href)}><NavIcon name={icon} size={16} />{name}</a></li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </CostaShell>
  );
}
