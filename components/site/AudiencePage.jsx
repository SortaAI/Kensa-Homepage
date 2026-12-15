import CostaShell from './CostaShell';
import { G } from '@/lib/gradients';
import { whatsapp } from '@/lib/contact';
import FlowGraphic, { FLOW_CSS } from './FlowGraphic';

// Layout for the audience pages (/para/<slug>/). Optional "flow" adds the animated hero
// illustration; optional "shot" places a product screenshot before the body's h2 number "before";
// optional "points" ([title, text, href, linkText]) adds a three-up summary under the hero; optional
// "faqs" ([question, answer]) adds a FAQ block that the route repeats as FAQPage structured data.
const AUD_CSS = `
.kn-aud-hero{display:grid;grid-template-columns:minmax(0,1fr);gap:48px;align-items:center}
@media (min-width:960px){.kn-aud-hero--flow{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)}}
.kn-aud-hero h1{text-wrap:balance}
.kn-aud-hero p{text-wrap:pretty}
.kn-aud .kn-prose p,.kn-aud .kn-prose li{max-width:38em}
.kn-aud .kn-prose h2{text-wrap:balance}
.kn-aud .kn-prose li{text-wrap:pretty}
.kn-aud .kn-shot{padding:clamp(16px,3vw,28px) clamp(16px,3vw,28px) 14px;border-radius:24px;border:1px solid #E6DCD6;background:radial-gradient(70% 80% at 0% 0%,#CFDDEB 0%,transparent 70%),radial-gradient(60% 70% at 100% 55%,#F2CDB9 0%,transparent 70%),#F8F4F1}
.kn-aud .kn-shot img{max-width:100%;width:auto;max-height:520px;margin:0 auto;border:0;border-radius:0;background:none}
.kn-aud .kn-shot figcaption{text-align:center;margin-top:14px;color:#4B5D69;text-wrap:balance}
.kn-aud-points{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:0 40px}
@media (min-width:860px){.kn-aud-points{grid-template-columns:repeat(3,minmax(0,1fr))}}
.kn-aud-points li{border-top:1px solid #DCCFC7;padding:20px 0 24px}
.kn-aud-points h2{margin:0;font-size:19px;line-height:1.3;letter-spacing:-0.01em;font-weight:600;color:#0E2A3B;text-wrap:balance}
.kn-aud-points p{margin:10px 0 12px;line-height:1.65;color:#33495A;text-wrap:pretty}
.kn-aud-points a{color:#18648A;font-weight:500;text-underline-offset:3px}
${FLOW_CSS}`;

function withShot(body, shot) {
  if (!shot) return [body];
  const parts = body.split(/(?=<h2)/);
  const at = Math.min(shot.before ?? 2, parts.length);
  return [parts.slice(0, at).join(''), parts.slice(at).join('')];
}

export default function AudiencePage({ page }) {
  const [first, rest] = withShot(page.body, page.shot);
  return (
    <CostaShell>
      <style dangerouslySetInnerHTML={{ __html: AUD_CSS }} />
      <section className="wrap" style={{ paddingTop: '72px' }}>
        <nav className="kn-crumbs" aria-label="Migas de pan">
          <a href="/">Inicio</a><span aria-hidden="true">/</span><span>{page.label}</span>
        </nav>
        <div className={page.flow ? 'kn-aud-hero kn-aud-hero--flow' : 'kn-aud-hero'} style={{ marginTop: '28px', borderRadius: '28px', background: G[0], padding: 'clamp(28px,5vw,64px)' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: page.flow ? 'clamp(32px,3.8vw,50px)' : 'clamp(32px,4.6vw,56px)', lineHeight: 1.08, letterSpacing: '-0.03em', fontWeight: 600, maxWidth: '900px' }}>{page.title}</h1>
            <p style={{ marginTop: '24px', fontSize: '18px', lineHeight: 1.7, maxWidth: '34em' }}>{page.lead}</p>
            {page.intro ? <p style={{ lineHeight: 1.7, maxWidth: '34em' }}>{page.intro}</p> : null}
            <div className="kn-prose" style={{ marginTop: '28px' }}><a className="button" href="/contacto/">Solicitar una demo</a></div>
            <p style={{ fontSize: '13px', lineHeight: 1.7, maxWidth: '640px', color: '#4B5D69' }}>{page.microcopy}</p>
          </div>
          {page.flow ? <FlowGraphic flow={page.flow} /> : null}
        </div>
      </section>
      {page.points ? (
        <section className="wrap" aria-label="Qué resuelve Kensa" style={{ paddingTop: '48px' }}>
          <ul className="kn-aud-points">
            {page.points.map(([title, text, href, more]) => (
              <li key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
                {href ? <a href={href}>{more}</a> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="wrap kn-aud" style={{ paddingTop: page.points ? '40px' : '56px', paddingBottom: '88px' }}>
        <div className="kn-article-grid">
          <aside className="kn-toc" aria-label="Explora Kensa"><p>Explora Kensa</p><nav>{page.links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav></aside>
          <div>
            <article className="kn-prose">
              <div dangerouslySetInnerHTML={{ __html: first }} />
              {page.shot ? (
                <figure className="kn-shot">
                  <img src={page.shot.src} alt={page.shot.alt} width={page.shot.w} height={page.shot.h} loading="lazy" decoding="async" />
                  <figcaption>{page.shot.caption}</figcaption>
                </figure>
              ) : null}
              {rest ? <div dangerouslySetInnerHTML={{ __html: rest }} /> : null}
            </article>
            {page.faqs ? (
              <section className="kn-prose kn-faq" aria-labelledby="preguntas-frecuentes" style={{ marginTop: '56px' }}>
                <h2 id="preguntas-frecuentes">Preguntas frecuentes</h2>
                {page.faqs.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </section>
            ) : null}
            <nav className="kn-prose" aria-label="Recursos relacionados" style={{ marginTop: '40px' }}>
              <h2>Sigue explorando</h2>
              <ul>{page.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
            </nav>
            <div className="kn-prose kn-related" style={{ marginTop: '48px', padding: 'clamp(26px,4vw,40px)', borderRadius: '24px', background: '#0E2A3B', color: '#DCE6EC' }}>
              <h2>Revisa el flujo de tu recepción</h2>
              <a className="button" href="/contacto/">{page.cta}</a>
              <p>{page.microcopy}</p>
              <p>¿Prefieres escribir? <a href={whatsapp('funciones')} target="_blank" rel="noopener" data-wa="para" style={{ color: '#FFFFFF' }}>Pregúntanos por WhatsApp</a></p>
            </div>
          </div>
        </div>
      </section>
    </CostaShell>
  );
}
