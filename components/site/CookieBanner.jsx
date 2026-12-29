'use client';
// Cookie consent. There are two versions, chosen by the visitor's country:
// - "ask" (everywhere except Mexico, and whenever the country is unknown): Google Analytics,
//   Microsoft Clarity and Metricool load only after "Aceptar".
// - "notice" (Mexico, where tacit consent is valid): a small notice says they are in use and
//   how to turn them off. They load when the notice shows, and never after being turned off.
// Analytics runs only on holakensa.com (never on previews or localhost).
import React from 'react';

const KEY = 'kensa_cookie_consent_v1';
const GA_ID = 'G-8TMPZ18FTY'; // Google Analytics 4, holakensa.com stream
const CLARITY_ID = 'z68d2oodee'; // Microsoft Clarity project
const METRICOOL_HASH = 'b35fa2a216b64f0f8ea32c20ec3e7a93'; // Metricool website connection
const PRODUCTION = ['www.holakensa.com', 'holakensa.com'];

function read() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function save(value) {
  try {
    localStorage.setItem(KEY, value);
    return localStorage.getItem(KEY) === value;
  } catch {
    return false;
  }
}

// If a "no" can't be remembered, the notice version can't be honored, so ask instead.
function canSave() {
  try {
    localStorage.setItem(KEY + '_test', '1');
    localStorage.removeItem(KEY + '_test');
    return true;
  } catch {
    return false;
  }
}

// See next.config.mjs. Any failure means the country is unknown: ask first.
async function regionMode() {
  if (!canSave()) return 'ask';
  try {
    const res = await fetch('/cookies-region.json', { cache: 'no-store', signal: AbortSignal.timeout(4000) });
    return res.ok && (await res.json()).mode === 'notice' ? 'notice' : 'ask';
  } catch {
    return 'ask';
  }
}

function loadAnalytics() {
  if (!PRODUCTION.includes(location.hostname) || window.__kensaAnalyticsLoaded) return;
  window.__kensaAnalyticsLoaded = true;
  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  if (CLARITY_ID) {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    const c = document.createElement('script');
    c.async = true;
    c.src = 'https://www.clarity.ms/tag/' + CLARITY_ID;
    document.head.appendChild(c);
  }
  if (METRICOOL_HASH) {
    // Counts one page view per load; it sets no cookies.
    const m = document.createElement('script');
    m.async = true;
    m.src = 'https://tracker.metricool.com/resources/be.js';
    m.onload = () => window.beTracker?.t({ hash: METRICOOL_HASH });
    document.head.appendChild(m);
  }
}

function clearAnalyticsCookies() {
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim();
    if (!/^(_ga($|_)|_clck$|_clsk$)/.test(name)) return;
    ['', location.hostname, '.' + location.hostname].forEach((domain) => {
      document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax' + (domain ? '; Domain=' + domain : '');
    });
  });
}

export default function CookieBanner() {
  // null (closed), 'ask', 'notice' or 'settings' (the notice's on/off choice)
  const [view, setView] = React.useState(null);
  const [measure, setMeasure] = React.useState(true);
  const first = React.useRef(null);
  const returnFocus = React.useRef(null);
  const moveFocus = React.useRef(false);

  React.useEffect(() => {
    // Stored values: 'granted', 'denied', or 'noticed' ("Entendido" on the Mexican notice).
    // 'noticed' is not an explicit yes, so it only counts while the visitor is in Mexico.
    const stored = read();
    let mode = null;
    let live = true;
    const region = regionMode().then((m) => (mode = m));
    if (stored === 'granted') loadAnalytics();
    else if (stored !== 'denied') {
      region.then((m) => {
        if (!live || ['granted', 'denied'].includes(read())) return;
        if (m === 'notice') {
          loadAnalytics();
          if (stored !== 'noticed') setView((v) => v || 'notice');
        } else setView('ask');
      });
    }
    // Footer "Cookies" (and any [data-cookie-preferences]) reopens the choice
    const onClick = async (e) => {
      if (e.target.closest && e.target.closest('[data-cookie-preferences]')) {
        e.preventDefault();
        returnFocus.current = document.activeElement;
        if (!mode) await region;
        if (!live) return;
        moveFocus.current = true;
        setMeasure(read() !== 'denied');
        setView(mode === 'notice' ? 'settings' : 'ask');
      }
    };
    document.addEventListener('click', onClick);
    return () => {
      live = false;
      document.removeEventListener('click', onClick);
    };
  }, []);

  React.useEffect(() => {
    if (!view || !moveFocus.current) return;
    moveFocus.current = false;
    if (first.current) first.current.focus();
  }, [view]);

  function openSettings() {
    moveFocus.current = true;
    setMeasure(true);
    setView('settings');
  }

  function choose(value) {
    save(value);
    setView(null);
    if (value === 'denied') {
      clearAnalyticsCookies();
      if (window.__kensaAnalyticsLoaded) return location.reload();
    } else loadAnalytics();
    if (returnFocus.current && returnFocus.current.isConnected) returnFocus.current.focus();
  }

  if (!view) return null;
  return (
    <div
      role={view === 'ask' ? 'dialog' : 'region'}
      aria-label={view === 'ask' ? 'Preferencias de cookies' : 'Aviso de cookies'}
      aria-describedby="kensa-cookie-text"
      className={view === 'ask' ? 'kn-cookie' : 'kn-cookie kn-cookie-mx'}
    >
      <style>{`
.kn-cookie{position:fixed;left:20px;right:20px;bottom:20px;z-index:60;max-width:680px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:16px 20px;padding:18px 20px 18px 22px;border-radius:22px;background:#FFFFFF;border:1px solid #E8DFDA;box-shadow:0 24px 56px rgba(14,42,59,0.16);font-family:'Poppins',system-ui,sans-serif;color:#0E2A3B;animation:kn-cookie-in .45s cubic-bezier(.16,1,.3,1)}
.kn-cookie p{flex:1 1 300px;margin:0;font-size:14px;line-height:1.6;color:#4B5D69}
.kn-cookie p a{color:#18648A}
.kn-cookie div{display:flex;gap:10px;flex:none}
.kn-cookie button{font:inherit;font-size:14px;font-weight:500;border-radius:999px;padding:11px 18px;cursor:pointer;transition:background-color .15s ease-out}
.kn-cookie .ok{background:#18648A;color:#FFFFFF;border:1px solid #18648A}
.kn-cookie .ok:hover{background:#114E6C}
.kn-cookie .no{background:#FFFFFF;color:#0E2A3B;border:1px solid #D6CBC4}
.kn-cookie .no:hover{background:#F2E9E5}
.kn-cookie-mx{right:auto;width:290px;max-width:calc(100vw - 40px);box-sizing:border-box;margin:0;gap:12px;padding:16px 18px;border-radius:18px}
.kn-cookie-mx p{flex:1 1 100%;font-size:13px;line-height:1.55}
.kn-cookie-mx div{width:100%;align-items:center}
.kn-cookie-mx button{min-height:44px;padding:9px 18px}
.kn-cookie-mx .cfg{background:none;border:0;padding:9px 10px;color:#18648A;text-decoration:underline;text-underline-offset:3px}
.kn-cookie-mx .cfg:hover{color:#114E6C}
.kn-cookie-mx label{flex:1 1 100%;display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:44px;font-size:14px;font-weight:500;cursor:pointer}
.kn-cookie-mx input{flex:none;width:22px;height:22px;margin:0;accent-color:#18648A;cursor:pointer}
.kn-cookie :focus-visible{outline:3px solid #18648A;outline-offset:3px}
@keyframes kn-cookie-in{from{opacity:0;transform:translateY(12px)}}
@media (max-width:560px){.kn-cookie{left:12px;right:12px;bottom:12px;padding:16px}.kn-cookie div{width:100%}.kn-cookie button{flex:1}.kn-cookie-mx{width:auto;max-width:none;padding:14px 16px}.kn-cookie-mx .cfg{flex:none}}
@media (prefers-reduced-motion:reduce){.kn-cookie{animation:none}}
`}</style>
      {view === 'ask' && (
        <>
          <p id="kensa-cookie-text">
            Usamos herramientas de analítica, como Google Analytics, Microsoft Clarity y Metricool, para entender cómo se usa el sitio.
            Puedes aceptarlas o continuar solo con las cookies esenciales. <a href="/privacidad/#cookies">Leer más</a>.
          </p>
          <div>
            <button ref={first} type="button" className="no" onClick={() => choose('denied')}>
              Solo esenciales
            </button>
            <button type="button" className="ok" onClick={() => choose('granted')}>
              Aceptar
            </button>
          </div>
        </>
      )}
      {view === 'notice' && (
        <>
          <p id="kensa-cookie-text">
            Usamos cookies para medir y mejorar el sitio. Recaban datos de tu visita, como las páginas que ves y tu ubicación
            aproximada. Puedes desactivarlas en Configurar. <a href="/privacidad/#cookies">Aviso de privacidad</a>
          </p>
          <div>
            <button type="button" className="ok" onClick={() => choose('noticed')}>
              Entendido
            </button>
            <button type="button" className="cfg" onClick={openSettings}>
              Configurar
            </button>
          </div>
        </>
      )}
      {view === 'settings' && (
        <>
          <label>
            Cookies de medición
            <input
              ref={first}
              type="checkbox"
              checked={measure}
              aria-describedby="kensa-cookie-text"
              onChange={(e) => setMeasure(e.target.checked)}
            />
          </label>
          <p id="kensa-cookie-text">
            Google Analytics, Microsoft Clarity y Metricool nos muestran cómo se usa el sitio. Las cookies esenciales siempre están activas.{' '}
            <a href="/privacidad/#cookies">Leer más</a>
          </p>
          <div>
            <button type="button" className="ok" onClick={() => choose(measure ? 'granted' : 'denied')}>
              Guardar
            </button>
          </div>
        </>
      )}
    </div>
  );
}
