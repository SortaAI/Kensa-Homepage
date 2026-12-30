// Email signup on the template guides (CapturaFormatos.jsx) and its endpoint
// (app/api/suscribir/route.mjs). A guide shows the form where its body has
// <!--suscripcion-->, and only if its slug is listed here.

// Guide slug -> key of its WhatsApp message (lib/contact.js) for the "see this form in digital"
// line, or null where the download isn't a form that a patient fills and signs.
export const GUIAS_SUSCRIPCION = {
  'ficha-identificacion-paciente': 'ficha',
  'consentimiento-informado-formato': 'consentimiento',
  'consentimiento-informado-psicologia': 'psicologia',
  'historia-clinica-formato-nom-004': 'historia',
  'historia-clinica-dental-formato': 'dental',
  'aviso-privacidad-consultorio-medico': 'aviso',
  'agenda-citas-medicas-excel': null,
  'verificacion-sanitaria-consultorio-checklist': null,
  'checklist-formatos-consultorio': null,
  'checklist-recepcion-clinica': null,
  'checklist-teleconsulta': null,
  'llenado-formatos-nom-004': null,
  'nom-004-expediente-clinico': null,
  'preconsulta-digital': null,
  'asistente-virtual-consultorios': null,
  'elegir-software-clinica': null,
  'seguridad-software-medico-nube': null,
};

export const ROLES = [
  ['consultorio', 'Consultorio o clínica'],
  ['estudiante', 'Estudiante'],
  ['otro', 'Otro'],
];

// Saved with each contact, to know which privacy text they accepted. Change it whenever the
// text under the checkbox or the marketing lines in content/legal/privacidad.json change.
export const AVISO_VERSION = '2026-12-30';

export const MARCA = '<!--suscripcion-->';

// Off on the live site until SIGNUP_LIVE is true in next.config.mjs.
export const SUSCRIPCION_ACTIVA = process.env.NEXT_PUBLIC_SUSCRIPCION === '1';

// The privacy notice's lines about the signup sit between <!--suscripcion--> and
// <!--/suscripcion-->, and show only where the form does, so both go live together.
export const textoLegal = (html) =>
  html.replace(/<!--suscripcion-->([\s\S]*?)<!--\/suscripcion-->/g, SUSCRIPCION_ACTIVA ? '$1' : '');

export const esCorreo = (s) => s.length <= 254 && /^[^\s@<>"(),:;\\]+@([a-z0-9-]+\.)+[a-z]{2,}$/i.test(s);
