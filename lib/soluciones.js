// Solution pages ("Soluciones" menu, by situation). Each tells one story: the problem in the
// clinic's words, how Kensa handles it, which modules do it, then the proof and the CTA.
// Rendered by components/site/ModulePage.jsx. No testimonials until there are real ones.
import { DEMO_PAGE } from './modules';
import { shot } from './shots';

const M = {
  contigo: ['Kensa Contigo', 'Contigo.dc.html', 'browser'],
  responde: ['Kensa Responde', '/producto/responde/', 'chat'],
  agenda: ['Kensa Agenda', '/producto/agenda/', 'calendar'],
  papeles: ['Kensa Formatos', '/producto/formatos/', 'file'],
  expedientes: ['Kensa Expedientes', '/producto/expedientes/', 'shield'],
};
const mod = (k, what) => [...M[k], what];

const SOL = [
  ['Recepción saturada de WhatsApp', '/soluciones/recepcion-saturada-whatsapp/', 'inbox'],
  ['Citas canceladas de último momento', '/soluciones/cancelaciones-de-ultimo-momento/', 'clock'],
  ['Ya uso Doctoralia gratis', '/soluciones/ya-uso-doctoralia/', 'swap'],
  ['Papeleo en cada consulta', '/soluciones/papeleo-en-cada-consulta/', 'clipboard'],
];
const otherSols = (path) => SOL.filter((s) => s[1] !== path);

const CRUMB = ['Inicio', '/'];
const PROOF_DEMO = ['Agenda una demostración', 'Te mostramos el flujo completo con datos de práctica.', 'Agendar una demostración', '/contacto/?interes=demo'];
const PROOF_TRIAL = ['Pruébalo 14 días en tu clínica', 'El modo de prueba usa datos de práctica: nada llega a pacientes reales hasta que activas.', 'Empezar mi prueba', '/contacto/?interes=prueba'];

export const SOLUCIONES = {
  'recepcion-saturada-whatsapp': {
    video: 'responde',
    path: '/soluciones/recepcion-saturada-whatsapp/',
    name: 'Recepción saturada de WhatsApp',
    crumb: CRUMB,
    afterTitle: 'Con Kensa',
    icon: 'inbox',
    h1: ['Tu recepción contesta lo mismo todo el día.', 'Que lo conteste Kensa'],
    lead: 'Un menú en tu mismo número de WhatsApp recibe las solicitudes para agendar y reagendar. Tu equipo confirma las citas y atiende lo que de verdad necesita a una persona.',
    chips: [
      { icon: 'chat', tone: 'blue', small: 'WhatsApp · 8:02 a.m.', text: '¿Tienen lugar hoy?' },
      { icon: 'chat', tone: 'blue', small: 'WhatsApp · 8:05 a.m.', text: '¿Me manda la ficha?' },
      { icon: 'zap', tone: 'coral', small: 'Resuelto con el menú', text: '2 solicitudes por confirmar' },
      { icon: 'inbox', tone: 'green', small: 'Para tu equipo', text: '1 conversación en Mensajes' },
    ],
    hero: { what: 'WhatsApp del paciente con el menú y la bandeja de Mensajes del equipo', frame: 'Buscar en el tablero: Mensajes', mockup: 'MacBook Pro + iPhone 17 Pro' },
    trust: ['Tu mismo número', 'Responde también de noche', 'Una bandeja para el equipo', 'Tu equipo confirma cada cita'],
    ba: {
      title: ['De contestar todo', 'a resolver lo importante'],
      before: [
        '“Todo el día contesto lo mismo”: horarios, ubicación, formatos.',
        'Los pacientes esperan horas una respuesta, y algunos se van.',
        'El celular de recepción guarda conversaciones de toda la clínica.',
      ],
      after: [
        'El menú recibe solicitudes para agendar y reagendar, a cualquier hora.',
        'Lo que necesita a una persona llega a Mensajes con su motivo.',
        'Las conversaciones viven en la clínica, y tu equipo ve quién ya contestó.',
      ],
    },
    featsTitle: ['Cómo se ordena', 'tu WhatsApp'],
    feats: [
      {
        h: 'Las preguntas de siempre se resuelven solas',
        p: 'El paciente recibe un menú: agendar, reagendar o hablar con el doctor. Si quiere cita, ve días y horas libres en ese momento.',
        pills: ['Menú de 3 opciones', 'Días y horas libres', 'A cualquier hora'],
        cards: [
          { icon: 'chat', tone: 'blue', text: 'Hola, quiero una cita', small: 'Paciente · 10:41 p.m.' },
          { icon: 'zap', tone: 'coral', text: '1. Agendar  2. Reagendar  3. Hablar con doctor', small: 'Al instante' },
        ],
        shot: 'Chat con el menú, en iPhone 17 Pro.',
      },
      {
        h: 'Las citas llegan para que tu equipo decida',
        p: 'Las solicitudes esperan en Por confirmar. Confirmas con un clic y el aviso le llega al paciente por WhatsApp.',
        pills: ['Por confirmar', 'Aviso automático'],
        cards: [
          { icon: 'clock', tone: 'coral', text: 'Por confirmar', small: '3 solicitudes nuevas', tag: 'Nuevo', tagTone: 'coral' },
          { icon: 'check', tone: 'green', text: 'Confirmada · vie 10:00', small: 'Aviso enviado por WhatsApp', tag: 'Listo' },
        ],
        shot: 'S36 Solicitudes por confirmar, sin dispositivo.',
      },
      {
        h: 'Lo demás, en una sola bandeja',
        p: 'Cada chat que necesita a una persona llega a Mensajes con su motivo. Lo resuelves desde la computadora y el menú retoma.',
        pills: ['El motivo de cada chat', 'Aviso de 24 horas'],
        cards: [
          { icon: 'inbox', tone: 'blue', text: 'Lucía R.', small: '“Quiere hablar con el doctor”', tag: 'Abierta', tagTone: 'coral' },
          { icon: 'inbox', tone: 'blue', text: 'Pedro A.', small: '“Pidió su formato”', tag: 'Resuelta' },
        ],
        shot: 'Bandeja de Mensajes, en MacBook Pro.',
      },
    ],
    flow: [
      ['chat', 'El paciente escribe', 'A tu mismo número, a la hora que sea.'],
      ['zap', 'El menú resuelve lo de rutina', 'Agendar, reagendar o pasar el chat a tu equipo.'],
      ['inbox', 'Tu equipo atiende lo importante', 'En Mensajes y en Por confirmar, sin revisar el celular.'],
    ],
    modules: [
      mod('responde', 'El menú de WhatsApp y la bandeja de Mensajes.'),
      mod('agenda', 'Las solicitudes llegan a Por confirmar y confirmas en un clic.'),
      mod('papeles', 'Los formatos que tu equipo manda por WhatsApp.'),
      mod('contigo', 'Una página para que agenden sin escribir.'),
    ],
    objections: [
      ['¿Tengo que cambiar de número?', 'No. Funciona con tu número actual de WhatsApp Business.'],
      ['¿Es un chatbot que inventa respuestas?', 'No. Es un menú de tres opciones con respuestas predecibles, y no agenda citas sin que tu equipo confirme.'],
      ['¿Qué pasa con los chats de la noche?', 'El menú responde a cualquier hora. Lo que necesita a una persona espera en Mensajes.'],
    ],
    proof: [PROOF_DEMO, PROOF_TRIAL, ['Lee la guía', 'Cómo organizar la recepción de una clínica con varios médicos.', 'Leer la guía', '/recursos/organizar-recepcion-varios-medicos/']],
    note: 'Meta cobra los mensajes de WhatsApp directamente a la clínica, también durante la prueba.',
    faqs: [
      ['¿Puedo seguir usando WhatsApp Business en mi celular?', 'Sí. Conectas tu número con el inicio de sesión de Meta y puedes seguir usando la app.'],
      ['¿Cuánto tarda en estar listo?', 'La aprobación de tus mensajes depende de Meta y normalmente tarda como un día. Mientras, practicas en el modo de prueba.'],
      ['¿Cuántas personas pueden usar la bandeja?', 'Todo tu equipo. Kensa no cobra por usuario.'],
    ],
    related: otherSols('/soluciones/recepcion-saturada-whatsapp/'),
  },

  'cancelaciones-de-ultimo-momento': {
    video: 'agenda',
    path: '/soluciones/cancelaciones-de-ultimo-momento/',
    name: 'Citas canceladas de último momento',
    crumb: CRUMB,
    afterTitle: 'Con Kensa',
    icon: 'clock',
    h1: ['Alguien cancela a las 9.', 'A las 10, el horario ya está ocupado'],
    lead: 'Cuando se libera un horario, tu equipo elige a quién ofrecerlo y Kensa manda las ofertas por WhatsApp, una por una. Si alguien acepta, la cita se agenda sola.',
    chips: [
      { icon: 'refresh', tone: 'coral', small: '9:04 a.m.', text: 'Canceló Ana P. · 10:00' },
      { icon: 'send', tone: 'blue', small: 'Lista de espera', text: 'Oferta enviada a Luis G.' },
      { icon: 'check', tone: 'green', small: '9:21 a.m.', text: 'Luis aceptó · cita agendada' },
      { icon: 'calendar', tone: 'blue', small: 'Agenda', text: 'Vie 10:00 · ocupado' },
    ],
    hero: { what: 'Lista de espera con una oferta en curso junto a la agenda', frame: 'Buscar en el tablero: Lista de espera', mockup: 'MacBook Pro de frente' },
    trust: ['Tu equipo elige a quién', 'Ofertas una por una', 'Solo en horario de atención', 'Solo a quien aceptó recibirlas'],
    ba: {
      title: ['Un hueco', 'que se vuelve a llenar'],
      before: [
        '“Alguien cancela y me pongo a llamar.”',
        'Mientras recepción llama, el horario se queda vacío.',
        'Nadie recuerda quién quería una cita antes.',
      ],
      after: [
        'Tu lista de espera está en Kensa, con quién quiere qué horario.',
        'Kensa manda las ofertas por WhatsApp, una por una, en el orden que eliges.',
        'Cuando alguien acepta, la cita se agenda y el horario se ocupa.',
      ],
    },
    featsTitle: ['Cómo se cubre', 'una cancelación'],
    feats: [
      {
        h: 'La lista de espera, siempre a la mano',
        p: 'Los pacientes que quieren una cita antes quedan en la lista. Solo reciben ofertas quienes aceptaron por WhatsApp, y pueden darse de baja.',
        pills: ['Con consentimiento', 'Baja cuando quieran'],
        cards: [
          { icon: 'users', tone: 'blue', text: 'Luis G.', small: 'Quiere mañanas · acepta ofertas' },
          { icon: 'users', tone: 'blue', text: 'Sofía M.', small: 'Cualquier horario · acepta ofertas' },
        ],
        shot: 'Lista de espera, sin dispositivo.',
      },
      {
        h: 'Tu equipo elige, Kensa manda',
        p: 'Eliges a quién ofrecer el horario y en qué orden. Las ofertas salen una por una, solo dentro de tu horario de atención.',
        pills: ['Una por una', 'Solo en horario de atención'],
        cards: [
          { icon: 'calendar', tone: 'coral', text: 'Se liberó vie 10:00', small: 'Canceló Ana P.' },
          { icon: 'send', tone: 'blue', text: 'Oferta a Luis G.', small: '1 de 4', tag: 'Enviada', tagTone: 'blue' },
        ],
        shot: 'Oferta en curso, sin dispositivo.',
      },
      {
        h: 'Si acepta, la cita queda agendada',
        p: 'El paciente ve una página segura con la clínica, la hora y la duración, sin información clínica. Al aceptar, la cita entra a tu agenda.',
        pills: ['Página segura', 'Sin datos clínicos'],
        cards: [
          { icon: 'check', tone: 'green', text: 'Luis aceptó', small: 'Vie 10:00 · 30 min', tag: 'Agendada' },
        ],
        shot: 'Página de oferta del paciente, en iPhone 17 Pro.',
      },
    ],
    flow: [
      ['refresh', 'Alguien cancela', 'El horario queda libre en tu agenda.'],
      ['send', 'Tu equipo ofrece el horario', 'Kensa manda las ofertas por WhatsApp, una por una.'],
      ['check', 'Alguien acepta', 'La cita se agenda y el horario vuelve a estar ocupado.'],
    ],
    modules: [
      mod('agenda', 'La agenda y la lista de espera con ofertas por WhatsApp.'),
      mod('responde', 'Para que el paciente reagende en vez de no llegar.'),
    ],
    objections: [
      ['¿Kensa manda ofertas sola?', 'No. Tu equipo elige a quién ofrecerle el horario y en qué orden.'],
      ['¿Se mandan ofertas de noche?', 'No. Solo salen dentro del horario de atención de tu clínica.'],
      ['¿Necesito algo de Meta?', 'Sí. El mensaje de oferta debe estar aprobado por Meta. Lo mandas desde Kensa y normalmente tarda como un día.'],
    ],
    proof: [PROOF_DEMO, PROOF_TRIAL, ['Lee la guía', 'Cómo cubrir cancelaciones de citas médicas.', 'Leer la guía', '/recursos/cubrir-cancelaciones-citas-medicas/']],
    note: 'Kensa ayuda a recuperar horarios; no garantiza que alguien acepte cada oferta.',
    faqs: [
      ['¿El paciente tiene que aceptar recibir ofertas?', 'Sí. Solo reciben ofertas quienes aceptaron por WhatsApp, y pueden darse de baja cuando quieran.'],
      ['¿Qué ve el paciente en la oferta?', 'Una página segura con la clínica, la hora y la duración. Nada de información clínica.'],
      ['¿Funciona con varias sucursales?', 'Sí. Cada sucursal tiene su calendario y su horario.'],
    ],
    related: otherSols('/soluciones/cancelaciones-de-ultimo-momento/'),
  },

  'ya-uso-doctoralia': {
    video: 'contigo',
    path: '/soluciones/ya-uso-doctoralia/',
    name: 'Ya uso Doctoralia',
    crumb: CRUMB,
    afterTitle: 'Con Kensa',
    icon: 'swap',
    h1: ['¿Ya usas Doctoralia?', 'Quédate, y ten tu propia página'],
    lead: 'Un directorio te ayuda a que te encuentren. Kensa te da una página que es solo tuya, conectada a tu agenda, y ordena todo lo que pasa después: confirmar, formatos y expediente.',
    secondary: { label: 'Ver una página de ejemplo', href: DEMO_PAGE },
    chips: [
      { icon: 'browser', tone: 'blue', small: 'Tu página', text: 'holakensa.com/c/tu-clinica' },
      { icon: 'clock', tone: 'coral', text: 'Por confirmar', badge: '2' },
      { icon: 'star', tone: 'coral', small: 'Después de la visita', text: 'Reseña en tu perfil de Google' },
      { icon: 'file', tone: 'green', small: 'Antes de la consulta', text: 'Formatos listos' },
    ],
    hero: { what: 'Página pública de una clínica, en escritorio', frame: 'S133 (recortar la franja de demostración)', mockup: 'Safari claro, inclinación ligera' },
    trust: ['Puedes seguir en tu directorio', 'Tu página sin otras clínicas', 'Sin plazo forzoso', 'Precio por ubicación, no por médico'],
    ba: {
      title: ['Un directorio para que te encuentren.', 'Kensa para todo lo demás'],
      before: [
        'Tu perfil comparte pantalla con otras clínicas de tu zona.',
        'La recepción sigue en WhatsApp, en papel y en llamadas.',
        'Las reseñas se quedan en la plataforma del directorio.',
      ],
      after: [
        'Tu página en holakensa.com es solo tuya: sin otras clínicas ni anuncios.',
        'Kensa ordena la recepción, los formatos y el expediente.',
        'Las reseñas se piden para tu perfil de Google.',
      ],
    },
    featsTitle: ['Lo que cambia', 'y lo que no'],
    feats: [
      {
        h: 'Tu lugar no está a la venta',
        p: 'Tu página muestra solo tu clínica: doctores, servicios, horarios y ubicación. Nadie puede pagar para aparecer en ella.',
        pills: ['Sin otras clínicas', 'Sin anuncios'],
        cards: [
          { icon: 'browser', tone: 'blue', text: 'Clínica Valle Norte', small: 'Página de ejemplo · solo esta clínica' },
          { icon: 'pin', tone: 'green', text: 'Sucursal Norte', small: 'Su propio enlace para Google' },
        ],
        shot: 'S133 Página pública, en Safari claro.',
      },
      {
        h: 'Puedes usar los dos',
        p: 'Conserva tu perfil en el directorio y pon ahí el enlace de tu página. Las citas que lleguen por tu página entran a tu agenda en Kensa.',
        pills: ['Sin cambiar de golpe', 'Una sola agenda'],
        cards: [
          { icon: 'search', tone: 'blue', text: 'Tu perfil en el directorio', small: 'Sigue igual' },
          { icon: 'browser', tone: 'coral', text: 'Enlace a tu página', small: 'Las citas entran a Kensa', tag: 'Nuevo', tagTone: 'coral' },
        ],
        shot: 'S128 Google Maps e Instagram, sin dispositivo.',
      },
      {
        h: 'Lo que pasa después de agendar',
        p: 'Confirmación por WhatsApp, formatos que el paciente llena en su celular, expediente firmado y sellado, y la invitación a reseña.',
        pills: ['Confirmar', 'Formatos', 'Expediente', 'Reseñas'],
        cards: [
          { icon: 'check', tone: 'green', text: 'Cita confirmada', small: 'Aviso por WhatsApp' },
          { icon: 'file', tone: 'blue', text: 'Ficha y consentimiento', small: 'Llenados en el celular', tag: 'Listos' },
          { icon: 'shield', tone: 'green', text: 'Expediente sellado', small: 'Firmado con cédula verificada' },
        ],
        shot: 'Preparar visitas, en MacBook Pro.',
      },
    ],
    flow: [
      ['search', 'Te encuentran donde sea', 'En tu directorio, en Google Maps o en tu Instagram.'],
      ['browser', 'Agendan en tu página', 'Con tus horarios reales, sin otras clínicas a un lado.'],
      ['check', 'Kensa ordena el resto', 'Confirmar, formatos, expediente y reseña en Google.'],
    ],
    modules: [
      mod('contigo', 'Tu propia página para agendar y las reseñas en Google.'),
      mod('agenda', 'Una sola agenda para las citas de todos lados.'),
      mod('papeles', 'Formatos que el paciente llena en su celular.'),
      mod('expedientes', 'Expedientes firmados, bloqueados y sellados.'),
    ],
    objections: [
      ['¿Tengo que dejar Doctoralia?', 'No. Puedes usar un directorio para que te encuentren y Kensa para la recepción. Tú decides si lo conservas.'],
      ['¿Cuánto cuesta comparado?', 'Kensa Estándar cuesta $1,499 MXN al mes + IVA por ubicación, sin plazo forzoso. El plan Starter de Doctoralia publicaba $1,740 al mes + IVA, facturado anualmente, al 3 de diciembre de 2026.'],
      ['¿Kensa me trae pacientes nuevos?', 'Kensa no es un directorio. Te da una página que Google puede leer y reseñas en tu perfil, pero no vende tu lugar ni te pone en una lista.'],
    ],
    proof: [
      ['Abre la página de ejemplo', 'Pide una cita como lo haría un paciente.', 'Ver la página de ejemplo', DEMO_PAGE],
      ['Lee la comparación completa', 'Precios publicados, funciones y cuándo te conviene quedarte con Doctoralia.', 'Leer la comparación', '/recursos/alternativa-a-doctoralia/'],
      PROOF_TRIAL,
    ],
    note: 'Precios de Doctoralia tomados de su página pública el 3 de diciembre de 2026. Pueden cambiar; revisa su sitio.',
    faqs: [
      ['¿Kensa aparece en un directorio de médicos?', 'No. Tu página vive en holakensa.com/c/tu-clinica y muestra solo tu clínica.'],
      ['¿Puedo mover mis citas de otra plataforma?', 'Recepción registra citas desde la agenda. Te ayudamos a planear el cambio durante el piloto.'],
      ['¿Hay plazo forzoso?', 'No. Kensa se paga mes a mes, por ubicación, sin cobro por usuario.'],
    ],
    related: otherSols('/soluciones/ya-uso-doctoralia/'),
  },

  'papeleo-en-cada-consulta': {
    video: 'formatos',
    path: '/soluciones/papeleo-en-cada-consulta/',
    name: 'Papeleo en cada consulta',
    crumb: CRUMB,
    afterTitle: 'Con Kensa',
    icon: 'clipboard',
    h1: ['Menos tabla y pluma.', 'Más consulta'],
    lead: 'Los formatos llegan al celular del paciente antes de la visita. Los llena una vez, los firma con el dedo y llegan al expediente sin volver a capturar nada.',
    chips: [
      { icon: 'send', tone: 'blue', small: 'Un día antes', text: 'Formatos enviados por WhatsApp' },
      { icon: 'zap', tone: 'coral', text: 'Se reutiliza en campos iguales' },
      { icon: 'pen', tone: 'green', small: 'Consentimiento', text: 'Firmado en el celular' },
      { icon: 'lock', tone: 'blue', small: 'Después de la consulta', text: 'Firmado y bloqueado' },
    ],
    hero: { what: 'Paciente llenando su ficha en el celular', frame: 'Buscar en el tablero: formulario del paciente', mockup: 'iPhone 17 Pro de frente' },
    trust: ['7 formatos o los tuyos', 'Sin descargar nada', 'Lo escriben una vez', 'Expediente firmado y sellado'],
    ba: {
      title: ['Del papel', 'al expediente firmado'],
      before: [
        '“Papel, escanear, volver a capturar.”',
        'El paciente llena la misma información en cada hoja.',
        'Los formatos se pierden o llegan incompletos.',
      ],
      after: [
        'Mandas el paquete de la visita por WhatsApp, correo o enlace.',
        'El paciente escribe sus datos una vez y se llenan en todos los formatos.',
        'Al terminar la consulta, el expediente se firma, se bloquea y se sella.',
      ],
    },
    featsTitle: ['Cómo desaparece', 'el papeleo'],
    feats: [
      {
        h: 'Tus formatos, digitales',
        p: 'Empieza con 7 formatos basados en la NOM-004 o sube los tuyos en PDF, escaneo o foto.',
        pills: ['7 formatos de inicio', 'Sube los tuyos'],
        cards: [
          { icon: 'file', tone: 'blue', text: 'Historia clínica', tag: 'Lista' },
          { icon: 'upload', tone: 'coral', text: 'Tu consentimiento.pdf', small: 'Campos detectados', tag: 'Por revisar', tagTone: 'coral' },
        ],
        shot: 'Mis documentos, sin dispositivo.',
      },
      {
        h: 'El paciente los llena antes de llegar',
        p: 'Desde su celular, sin descargar nada. Guarda y sigue después, y firma con el dedo.',
        pills: ['En casa', 'Firma con el dedo'],
        cards: [
          { icon: 'phone', tone: 'blue', text: 'Completa tus documentos', small: '3 formatos · 2 listos' },
          { icon: 'zap', tone: 'coral', text: 'Nombre y fecha de nacimiento', small: 'Llenados en los 3 formatos' },
        ],
        shot: 'Formulario del paciente, en iPhone 17 Pro.',
      },
      {
        h: 'Y terminan en un expediente firmado',
        p: 'El profesional revisa, firma con su cédula verificada y bloquea. Kensa lo sella y guarda quién lo vio.',
        pills: ['Cédula verificada', 'Sellado'],
        cards: [
          { icon: 'pen', tone: 'green', text: 'Firmado y bloqueado', small: 'Dra. Ana Robles' },
          { icon: 'shield', tone: 'blue', text: 'Sellado', small: 'Huella SHA-256' },
        ],
        shot: 'Firmar y bloquear, sin dispositivo.',
      },
    ],
    flow: [
      ['send', 'Mandas el paquete', 'Por WhatsApp, correo o enlace, antes de la visita.'],
      ['phone', 'El paciente llena y firma', 'Desde su celular, escribiendo sus datos una vez.'],
      ['lock', 'El expediente se cierra', 'Firmado con cédula, bloqueado y sellado.'],
    ],
    modules: [
      mod('papeles', 'Formatos, envíos, autollenado y firma en el celular.'),
      mod('expedientes', 'Firma con cédula verificada, bloqueo y sello.'),
      mod('responde', 'Si el paciente pide sus formatos por WhatsApp, el chat llega a tu equipo.'),
    ],
    objections: [
      ['¿Mis pacientes van a saber usarlo?', 'Abren un enlace y llenan una página. No descargan nada y pueden seguir después.'],
      ['¿Cumple la NOM-004?', 'Los formatos están estructurados conforme a la NOM-004 y la LFPDPPP 2025, no certificados. Tu clínica los revisa.'],
      ['¿Y si un paciente no tiene celular?', 'Recepción puede abrir el enlace en la clínica para que lo llene ahí.'],
    ],
    proof: [PROOF_DEMO, PROOF_TRIAL, ['Lee la guía', 'Cómo reducir el papeleo en el consultorio.', 'Leer la guía', '/recursos/reducir-papeleo-consultorio/']],
    note: 'La firma en pantalla queda ligada al expediente, pero no es una firma electrónica certificada.',
    faqs: [
      ['¿Puedo usar mis propios formatos?', 'Sí. Sube un PDF, un escaneo o una foto de hasta 20 páginas.'],
      ['¿Cuánto dura el enlace del paciente?', 'Cada enlace es personal y vence a los 7 días.'],
      ['¿Puedo exportar el expediente?', 'Sí, en PDF completo con respuestas y firmas.'],
    ],
    related: otherSols('/soluciones/papeleo-en-cada-consulta/'),
  },
};

const IMAGES = {
  'recepcion-saturada-whatsapp': {
    hero: { img: shot('mensajes-conversacion', 'win') },
    feats: [shot('wa-asistente'), shot('por-confirmar', 'panel'), shot('mensajes')],
  },
  'cancelaciones-de-ultimo-momento': {
    hero: { img: shot('horarios-por-cubrir', 'win') },
    feats: [shot('lista-de-espera'), shot('revisar-oferta', 'panel'), shot('wa-oferta')],
  },
  'ya-uso-doctoralia': {
    hero: { img: shot('contigo-pagina', 'win'), phone: shot('contigo-agendar-movil', 'phone'), url: 'holakensa.com/c/clinica-valle-norte' },
    feats: [shot('contigo-inicio-movil', 'phone'), shot('contigo-google'), shot('preparar-visitas-recorte')],
  },
  'papeleo-en-cada-consulta': {
    hero: { img: shot('enviar-documentos', 'win') },
    feats: [shot('mis-documentos'), shot('paciente-formato'), shot('registro-sellado')],
  },
};
for (const [k, v] of Object.entries(IMAGES)) {
  Object.assign(SOLUCIONES[k].hero, v.hero);
  SOLUCIONES[k].feats.forEach((f, i) => { if (v.feats[i]) f.img = v.feats[i]; });
}
