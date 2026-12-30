// Only fixed administrative identifiers; never send copied text, contacts, or form values.
export function trackEvent(name, identifiers = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (!['www.holakensa.com', 'holakensa.com'].includes(window.location.hostname)) return;
    // Analytics loads only once the visitor's cookie choice (or, in Mexico, the notice) allows it.
    if (!window.__kensaAnalyticsLoaded) return;
    if (window.localStorage.getItem('kensa_cookie_consent_v1') === 'denied') return;
    if (typeof window.gtag !== 'function') return;
    if (name === 'resource_copy' && identifiers.resource === 'mensajes-confirmar-citas-whatsapp' && /^mensaje-[1-8]$/.test(identifiers.message_id)) {
      window.gtag('event', name, { resource: identifiers.resource, message_id: identifiers.message_id });
    } else if (name === 'whatsapp_click' && /^[a-z0-9-]{2,32}$/.test(identifiers.placement || '')) {
      window.gtag('event', name, { placement: identifiers.placement });
    } else if (name === 'generate_lead' && ['contacto', 'inicio', 'plantilla-ficha', 'plantilla-consentimiento', 'plantilla-historia', 'plantilla-agenda', 'plantilla-dental', 'plantilla-psicologia'].includes(identifiers.form_id)) {
      window.gtag('event', name, { form_id: identifiers.form_id });
    } else if (name === 'suscripcion_formatos' && ['consultorio', 'estudiante', 'otro'].includes(identifiers.rol) && /^[a-z0-9-]{2,60}$/.test(identifiers.origen || '')) {
      window.gtag('event', name, { rol: identifiers.rol, origen: identifiers.origen });
    }
  } catch {
    // Optional measurement must never affect clipboard or form success.
  }
}
