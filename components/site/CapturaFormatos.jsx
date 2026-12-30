'use client';
// Optional email signup below the download box of the template guides. The downloads never
// depend on it. Saved by app/api/suscribir/route.vercel.js; which guides show it: lib/suscripcion.js.
import React from 'react';
import { trackEvent } from '@/lib/analytics';
import { whatsapp } from '@/lib/contact';
import { GUIAS_SUSCRIPCION, ROLES, esCorreo } from '@/lib/suscripcion';

const SIN_CONEXION = 'No pudimos guardar tu correo. Revisa tu conexión e inténtalo de nuevo.';

export default function CapturaFormatos({ slug }) {
  const [estado, setEstado] = React.useState('listo'); // listo | enviando | guardado
  const [errores, setErrores] = React.useState({});
  const [invitar, setInvitar] = React.useState(false);
  const formulario = React.useRef(null);
  const gracias = React.useRef(null);
  const wa = GUIAS_SUSCRIPCION[slug];

  React.useEffect(() => {
    if (estado === 'guardado') gracias.current.focus();
  }, [estado]);

  const mostrar = (e) => {
    setErrores(e);
    const campo = ['email', 'rol', 'consentimiento'].find((c) => e[c]);
    if (campo) formulario.current.querySelector(`[name="${campo}"]`).focus();
  };

  const enviar = async (ev) => {
    ev.preventDefault();
    if (estado === 'enviando') return;
    const f = new FormData(ev.currentTarget);
    const datos = {
      email: String(f.get('email') || '').trim(),
      rol: f.get('rol') || '',
      consentimiento: f.get('consentimiento') === 'si',
      origen: slug,
      _gotcha: f.get('_gotcha') || '',
    };
    const e = {};
    if (!esCorreo(datos.email)) e.email = 'Escribe un correo válido, como nombre@correo.com.';
    if (!datos.rol) e.rol = 'Elige para qué lo usas.';
    if (!datos.consentimiento) e.consentimiento = 'Marca la casilla para poder escribirte.';
    mostrar(e);
    if (Object.keys(e).length) return;

    setEstado('enviando');
    let res;
    let cuerpo = {};
    try {
      // The final slash matters: without it the site redirects.
      res = await fetch('/api/suscribir/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });
      cuerpo = await res.json().catch(() => ({}));
    } catch {
      setEstado('listo');
      mostrar({ general: SIN_CONEXION });
      return;
    }
    if (!res.ok || !cuerpo.ok) {
      setEstado('listo');
      mostrar({ [cuerpo.campo || 'general']: cuerpo.error || SIN_CONEXION });
      return;
    }
    if (!datos._gotcha) trackEvent('suscripcion_formatos', { rol: datos.rol, origen: slug });
    // The pilot offer (TemplateOffer.jsx) already invites clinics to WhatsApp once it is open.
    setInvitar(Boolean(wa) && datos.rol === 'consultorio' && !document.querySelector('.kn-offer'));
    setEstado('guardado');
  };

  const error = (campo) => (
    <p id={`suscripcion-error-${campo}`} className="kn-sus-error" role="alert">
      {errores[campo]}
    </p>
  );
  const describe = (campo) => (errores[campo] ? `suscripcion-error-${campo}` : undefined);

  if (estado === 'guardado') {
    return (
      <div className="kn-prose">
        <section className="kn-sus" role="status" tabIndex={-1} ref={gracias}>
          <p className="kn-sus-listo">¡Listo! Te escribo cuando haya un formato nuevo.</p>
          {invitar ? (
            <p>
              ¿Quieres ver este formato en digital, firmado desde el celular?{' '}
              <a href={whatsapp(wa)} target="_blank" rel="noopener" data-wa={`${wa}-suscripcion`}>
                Escríbenos por WhatsApp&nbsp;↗
              </a>
            </p>
          ) : null}
        </section>
      </div>
    );
  }

  return (
    <div className="kn-prose">
      <section className="kn-sus" aria-labelledby="suscripcion-titulo">
        <h2 id="suscripcion-titulo">¿Te aviso cuando suba nuevos formatos?</h2>
        <p>Un correo al mes con un formato nuevo y un consejo para tu recepción. Sin spam; te das de baja con un clic.</p>
        <form ref={formulario} onSubmit={enviar} noValidate>
          <div className="kn-sus-campo">
            <label htmlFor="suscripcion-email">Tu correo</label>
            <input
              id="suscripcion-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={254}
              required
              data-clarity-mask="true"
              aria-invalid={errores.email ? true : undefined}
              aria-describedby={describe('email')}
            />
            {error('email')}
          </div>
          <fieldset className="kn-sus-campo" aria-describedby={describe('rol')}>
            <legend>¿Para qué lo usas?</legend>
            <div className="kn-sus-roles">
              {ROLES.map(([id, texto]) => (
                <label key={id}>
                  <input type="radio" name="rol" value={id} required />
                  <span>{texto}</span>
                </label>
              ))}
            </div>
            {error('rol')}
          </fieldset>
          <div className="kn-sus-campo">
            <div className="kn-sus-acepto">
              <input
                id="suscripcion-acepto"
                type="checkbox"
                name="consentimiento"
                value="si"
                required
                aria-invalid={errores.consentimiento ? true : undefined}
                aria-describedby={['suscripcion-aviso', describe('consentimiento')].filter(Boolean).join(' ')}
              />
              <p>
                <label htmlFor="suscripcion-acepto">Acepto recibir correos de Kensa.</label>{' '}
                <a href="/privacidad/" target="_blank" rel="noopener">
                  Ver aviso de privacidad
                </a>
                .
              </p>
            </div>
            {error('consentimiento')}
          </div>
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
          <button type="submit" aria-disabled={estado === 'enviando'}>
            {estado === 'enviando' ? 'Guardando…' : 'Avísame'}
          </button>
          {error('general')}
          <p id="suscripcion-aviso" className="kn-sus-aviso">
            Sorta LLC (Kensa), 406 S. Balboa Road, El Paso, TX 79912, EE. UU., usa tu correo, para qué usas el formato y la página donde te suscribes para enviarte formatos, consejos e información de Kensa. Puedes darte de baja en cualquier correo o escribiendo a privacidad@holakensa.com.
          </p>
        </form>
      </section>
    </div>
  );
}
