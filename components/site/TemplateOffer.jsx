'use client';
// Shown on template guides (post.offer) once the visitor downloads the file, right under the
// button they used: the offer to set that same form up in Kensa (or see the agenda working). The download itself stays
// free and direct, and nothing here is in the page's HTML until then.
import React from 'react';
import { createPortal } from 'react-dom';
import { whatsapp } from '@/lib/contact';
import { FORMS, sendForm } from '@/lib/forms';

const FILE = 'a[href^="/recursos/descargas/"]';
const BOX = '.resource-download__copy, .resource-summary, .resource-download';

export default function TemplateOffer({ offer }) {
  const [host, setHost] = React.useState(null);
  const [phone, setPhone] = React.useState('');
  const [status, setStatus] = React.useState('idle'); // idle | sending | sent
  const [error, setError] = React.useState('');
  // Most downloads happen on a computer, where leaving a number is quicker than opening
  // WhatsApp, so the number goes first there. On a phone, WhatsApp goes first.
  const [computer, setComputer] = React.useState(false);
  const input = React.useRef(null);

  React.useEffect(() => {
    let node = null;
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest(FILE);
      // A download from the hero opens the offer in the page's download box, and brings it into view.
      const hero = a && a.closest('.resource-hero-actions');
      const box = hero ? document.querySelector(BOX) : a && a.closest(BOX);
      if (!box || node) return;
      node = document.createElement('div');
      node.className = 'kn-offer';
      const line = box.querySelector('.resource-download__pilot');
      if (line) line.hidden = true;
      // Inside the download box it sits under the buttons; the dark summary gets it right below.
      if (box.matches('.resource-summary')) box.after(node);
      else box.appendChild(node);
      setComputer(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
      setHost(node);
      if (hero) {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        (box.closest('.resource-download') || box).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      }
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      if (node) node.remove();
    };
  }, []);

  if (!host) return null;

  const submit = (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      setError('Escribe un WhatsApp de 10 dígitos o más, con lada.');
      input.current.focus();
      return;
    }
    setError('');
    setStatus('sending');
    sendForm(
      FORMS.contacto,
      {
        _subject: `Nueva solicitud · Plantilla descargada · ${offer.key}`,
        Interés: offer.interest,
        Plantilla: offer.key,
        WhatsApp: phone.trim(),
        'Página de origen': window.location.pathname,
        _gotcha: new FormData(e.currentTarget).get('_gotcha') || '',
      },
      `plantilla-${offer.key}`,
    ).then(
      () => setStatus('sent'),
      (err) => {
        setStatus('idle');
        setError(err.message);
      },
    );
  };

  const chat = (
    <React.Fragment key="chat">
      <a className={computer ? 'text-link kn-offer-alt' : 'button'} href={whatsapp(offer.key)} target="_blank" rel="noopener" data-wa={`${offer.key}-despues`}>
        {computer ? offer.ctaAlt : offer.cta}&nbsp;↗
      </a>
      {offer.note ? <p className="kn-offer-note">{offer.note}</p> : null}
    </React.Fragment>
  );
  const number =
    status === 'sent' ? (
      <p key="number" className="kn-offer-done" role="status">
        Listo. Te escribimos por WhatsApp al <span data-clarity-mask="true">{phone.trim()}</span>.
      </p>
    ) : (
      <form key="number" onSubmit={submit} noValidate>
        <label htmlFor="oferta-whatsapp">
          {computer ? 'Deja tu WhatsApp y te escribimos' : '¿Prefieres que te escribamos? Deja tu WhatsApp'}
        </label>
        <div className="kn-offer-row">
          <input
            ref={input}
            id="oferta-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="656 123 4567…"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'oferta-error oferta-aviso' : 'oferta-aviso'}
          />
          <button type="submit" aria-disabled={status === 'sending'}>
            {status === 'sending' ? 'Enviando…' : 'Escríbanme'}
          </button>
        </div>
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
        <p id="oferta-error" className="kn-offer-error" role="alert">{error}</p>
        <p id="oferta-aviso" className="kn-offer-note">
          Lo usamos solo para responderte. Consulta el <a href="/privacidad/">aviso de privacidad</a>.
        </p>
      </form>
    );

  return createPortal(
    <section aria-labelledby="oferta-titulo" className={computer ? 'kn-offer-number-first' : undefined}>
      <h2 id="oferta-titulo">{offer.title}</h2>
      <p>{offer.text}</p>
      <p>Si te sirve, empiezas el piloto de 45 días sin costo para clínicas fundadoras.</p>
      {computer ? [number, chat] : [chat, number]}
    </section>,
    host,
  );
}
