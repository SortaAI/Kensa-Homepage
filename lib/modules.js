// Content for the five module pages (components/site/ModulePage.jsx). Every claim here comes
// from the product (SortaAI app) or the existing feature pages; keep the honesty notes.
import { FAQ_CONTIGO, FAQ_AGENDA, FAQ_LISTA_DE_ESPERA } from './faqs';
import { whatsapp } from './contact';
import { shot } from './shots';

export const DEMO_PAGE = 'https://www.holakensa.com/c/clinica-valle-norte/';

const MODS = [
  ['Kensa Contigo', 'Contigo.dc.html', 'browser'],
  ['Kensa Responde', '/producto/responde/', 'chat'],
  ['Kensa Agenda', '/producto/agenda/', 'calendar'],
  ['Kensa Formatos', '/producto/formatos/', 'file'],
  ['Kensa Expedientes', '/producto/expedientes/', 'shield'],
];
const others = (name) => MODS.filter((m) => m[0] !== name);

const PROOF_DEMO = ['Agenda una demostración', 'Te mostramos el flujo completo con datos de práctica.', 'Agendar una demostración', '/contacto/?interes=demo'];
const PROOF_TRIAL = ['Pruébalo 14 días en tu clínica', 'El modo de prueba usa datos de práctica: nada llega a pacientes reales hasta que activas.', 'Empezar mi prueba', '/contacto/?interes=prueba'];

export const MODULES = {
  contigo: {
    video: 'contigo',
    path: '/contigo/',
    name: 'Kensa Contigo',
    icon: 'browser',
    wa: 'contigo',
    h1: ['Tus pacientes piden su cita solos,', 'aunque recepción esté ocupada'],
    lead: 'Tu clínica tiene su propia página en holakensa.com, conectada a tu agenda. Y después de cada visita, el paciente recibe tu enlace para dejar una reseña en Google.',
    secondary: { label: 'Ver una página de ejemplo', href: DEMO_PAGE },
    chips: [
      { icon: 'browser', tone: 'blue', small: 'Nueva solicitud · Web', text: 'Consulta general · vie 10:00' },
      { icon: 'clock', tone: 'coral', text: 'Por confirmar', badge: '2' },
      { icon: 'calendar', tone: 'green', small: 'Horario pedido', text: 'Ya no aparece en tu página' },
      { icon: 'star', tone: 'coral', small: 'Visita atendida', text: 'Invitación a reseña enviada' },
    ],
    hero: { what: 'Página pública de una clínica, en escritorio', frame: 'S133 (recortar la franja de demostración)', mockup: 'Safari claro, inclinación ligera' },
    trust: ['Tu página en holakensa.com', 'Horarios reales de tu agenda', 'Un enlace por sucursal', 'Sin anuncios ni otras clínicas'],
    ba: {
      title: ['Tu clínica,', 'abierta a cualquier hora'],
      before: [
        '“¿Tienen lugar el sábado?”, a las 11 de la noche, y nadie para contestar.',
        'Tu perfil en un directorio que también le muestra al paciente otras clínicas.',
        'Reseñas que se piden de memoria, y casi nunca.',
      ],
      after: [
        'Tu página muestra tus horarios libres a cualquier hora.',
        'Es solo tuya: sin otras clínicas ni anuncios, y tu lugar no se vende.',
        'Cada visita atendida recibe la invitación a dejar reseña en Google.',
      ],
    },
    featsTitle: ['Lo que ve el paciente,', 'lo que recibe tu equipo'],
    feats: [
      {
        h: 'Todo lo que el paciente pregunta, en una página',
        p: 'Doctores con su cédula, servicios y precios, fotos, horario, ubicación y preguntas frecuentes. Tú la editas y la ves en celular antes de publicar.',
        pills: ['Doctores y cédulas', 'Servicios y precios', 'Un enlace por sucursal'],
        cards: [
          { icon: 'users', tone: 'blue', text: 'Dra. Ana Robles', small: 'Ginecología · cédula verificada' },
          { icon: 'file', tone: 'coral', text: 'Consulta de primera vez', small: '45 min', tag: '$800', tagTone: 'blue' },
          { icon: 'pin', tone: 'green', text: 'Sucursal Norte', small: 'Lun a vie, 9:00 a 19:00' },
        ],
        shot: 'S135 Doctores y S136 Servicios y precios, en iPhone 17 Pro.',
      },
      {
        h: 'Horarios reales, tomados de tu agenda',
        p: 'El paciente elige sucursal, tipo de cita y hora. Solo ve horas libres, con la duración de cada cita y tus días cerrados.',
        pills: ['Solo horas libres', 'Duración por tipo de cita', 'Respeta días cerrados'],
        cards: [
          { icon: 'calendar', tone: 'blue', text: 'Viernes 30', small: '3 horarios libres' },
          { icon: 'clock', tone: 'green', text: '10:00 a.m.', small: 'Consulta general · 30 min', tag: 'Elegido' },
          { icon: 'chat', tone: 'coral', text: '¿Prefieres escribirnos?', small: 'Abre tu WhatsApp' },
        ],
        shot: 'S141 Elegir horario, en iPhone 17 Pro de frente.',
      },
      {
        h: 'Llega a Por confirmar, junto a todo lo demás',
        p: 'Tu equipo confirma y el paciente recibe la confirmación por WhatsApp. El horario deja de mostrarse en cuanto alguien lo pide.',
        pills: ['Tu equipo decide', 'Sin empalmes', 'Una sola agenda'],
        cards: [
          { icon: 'browser', tone: 'blue', text: 'Mariana López', small: 'Desde tu página · vie 10:00', tag: 'Por confirmar', tagTone: 'coral' },
          { icon: 'chat', tone: 'blue', text: 'Jorge Hernández', small: 'Desde WhatsApp · lun 12:30', tag: 'Por confirmar', tagTone: 'coral' },
          { icon: 'check', tone: 'green', text: 'Confirmación enviada', small: 'Por WhatsApp', tag: 'Confirmada' },
        ],
        shot: 'S37 Solicitudes por confirmar, sin dispositivo (Inset claro).',
      },
      {
        h: 'Después de la visita, una reseña en Google',
        p: 'Al marcar la visita como atendida, Kensa le manda al paciente tu enlace de reseña por WhatsApp. A todos por igual, sin nada a cambio.',
        pills: ['Sin filtrar a nadie', 'Una vez cada 90 días', 'Sin descuentos ni regalos'],
        cards: [
          { icon: 'check', tone: 'green', text: 'Visita marcada como atendida', small: 'Recepción · 12:40' },
          { icon: 'star', tone: 'coral', text: 'Invitación a reseña enviada', small: 'WhatsApp · enlace de tu perfil de Google' },
        ],
        shot: 'Falta en el tablero: mensaje de reseña en WhatsApp, en iPhone 17 Pro.',
      },
    ],
    flow: [
      ['search', 'Un paciente te busca', 'En Google Maps, en tu Instagram o con tu tarjeta. Tu enlace abre tu página.'],
      ['browser', 'Tu página muestra tus horarios', 'Los toma de tu agenda en Kensa, y vuelve a revisar la hora al enviar.'],
      ['check', 'Tu equipo confirma', 'La solicitud espera en Por confirmar y el paciente recibe la confirmación por WhatsApp.'],
    ],
    objections: [
      ['¿Y si ya uso Doctoralia?', 'Puedes conservar tu perfil y poner ahí el enlace de tu página. Las citas que lleguen por tu página entran directo a tu agenda en Kensa.'],
      ['¿Mis pacientes van a saber usarlo?', 'Es una página normal: eligen hora y escriben su nombre y su WhatsApp. No descargan nada ni crean una cuenta.'],
      ['¿Google me va a mostrar primero?', 'Kensa no controla cómo ordena Google. Te damos una página que Google puede leer y una lista de lo que le falta para estar completa.'],
    ],
    proof: [
      ['Abre la página de ejemplo', 'Pide una cita como lo haría un paciente. La clínica es ficticia; la página es la misma que tendrías.', 'Ver la página de ejemplo', DEMO_PAGE],
      ['Pide una vista previa con tus datos', 'Armamos una vista previa privada de tu página con la información pública de tu perfil de Google. Nadie más la ve.', 'Pedir mi vista previa', '/contacto/?interes=demo'],
      PROOF_TRIAL,
    ],
    note: 'Fuera de la ventana de 24 horas de WhatsApp, la invitación a reseña sale como mensaje aprobado y Meta puede cobrarlo a tu clínica.',
    faqs: FAQ_CONTIGO,
    related: others('Kensa Contigo'),
  },

  responde: {
    video: 'responde',
    path: '/producto/responde/',
    name: 'Kensa Responde',
    icon: 'chat',
    h1: ['Cada paciente recibe respuesta,', 'también de noche'],
    lead: 'Un menú en tu mismo número de WhatsApp resuelve lo de siempre: agendar, reagendar o pedir a una persona. Lo que necesita a tu equipo llega a una sola bandeja.',
    chips: [
      { icon: 'chat', tone: 'blue', small: 'WhatsApp · 11:42 p.m.', text: 'Hola, ¿tienen lugar mañana?' },
      { icon: 'zap', tone: 'coral', small: 'Menú enviado', text: 'Agendar · Reagendar · Hablar con doctor' },
      { icon: 'inbox', tone: 'blue', small: 'Pidió hablar con el doctor', text: 'Esperando en Mensajes' },
      { icon: 'check', tone: 'green', small: 'Recepción', text: 'Conversación resuelta' },
    ],
    hero: { what: 'Chat de WhatsApp con el menú de Kensa, junto a la bandeja de Mensajes', frame: 'Buscar en el tablero: Mensajes con conversación abierta', mockup: 'MacBook Pro + iPhone 17 Pro (diseño de dos dispositivos)' },
    trust: ['Tu número actual de WhatsApp Business', 'Menú de 3 opciones', 'Contesta fuera de horario', 'Una bandeja para el equipo'],
    ba: {
      title: ['Menos chats repetidos,', 'ninguno perdido'],
      before: [
        '“Todo el día contesto lo mismo.”',
        'Los chats viven en el celular personal de la recepcionista.',
        'Los mensajes de la noche nadie los ve hasta el día siguiente.',
      ],
      after: [
        'Lo de siempre se resuelve con un menú de tres opciones.',
        'Las conversaciones se quedan en la clínica, y tu equipo ve quién ya contestó.',
        'A cualquier hora, el paciente recibe una respuesta.',
      ],
    },
    featsTitle: ['Un menú para lo de siempre,', 'tu equipo para lo demás'],
    feats: [
      {
        h: 'Un menú, no un chatbot',
        p: 'Agendar, reagendar o hablar con el doctor. Respuestas predecibles: el menú no inventa ni agenda citas sin que tu equipo confirme.',
        pills: ['3 opciones', 'Sin respuestas improvisadas', 'Tu mismo número'],
        cards: [
          { icon: 'chat', tone: 'blue', text: 'Hola, quiero una cita', small: 'Paciente · 9:14 p.m.' },
          { icon: 'zap', tone: 'coral', text: '1. Agendar  2. Reagendar  3. Hablar con doctor', small: 'Kensa Responde · al instante' },
        ],
        shot: 'Chat de WhatsApp con el menú, en iPhone 17 Pro.',
      },
      {
        h: 'Sus formatos llegan por el mismo chat',
        p: 'Si el paciente pide sus formatos, el chat llega a Mensajes. Tu equipo elige los de su visita y le manda su enlace personal por WhatsApp.',
        pills: ['Enlace personal', 'Sin buscar en el historial'],
        cards: [
          { icon: 'file', tone: 'blue', text: 'Tus documentos para el viernes', small: 'Ficha de identificación · Consentimiento' },
          { icon: 'send', tone: 'green', text: 'Enlace enviado', small: 'Vence en 7 días', tag: 'Listo' },
        ],
        shot: 'Chat con el enlace de documentos, en iPhone 17 Pro.',
      },
      {
        h: 'Reagendar con horarios reales',
        p: 'El paciente ve días y horas libres de verdad. La solicitud llega a Por confirmar y tu equipo decide.',
        pills: ['Horas libres reales', 'Tu equipo confirma'],
        cards: [
          { icon: 'refresh', tone: 'coral', text: 'Quiere reagendar', small: 'Mar 12:00 → jue 17:30' },
          { icon: 'clock', tone: 'blue', text: 'Por confirmar', small: 'Agenda', tag: 'Nuevo', tagTone: 'coral' },
        ],
        shot: 'S36 Solicitudes por confirmar, sin dispositivo.',
      },
      {
        h: 'Una bandeja para lo que necesita a una persona',
        p: 'Cada chat llega con su motivo. Respondes desde la computadora, lo marcas como resuelto y el menú retoma. Kensa te avisa cuando se cierra la ventana de 24 horas.',
        pills: ['El motivo de cada chat', 'Aviso de 24 horas', 'Retención de 30 días a 10 años'],
        cards: [
          { icon: 'inbox', tone: 'blue', text: 'Lucía Ramírez', small: '“Quiere hablar con el doctor”', tag: 'Abierta', tagTone: 'coral' },
          { icon: 'inbox', tone: 'blue', text: 'Pedro Aguilar', small: '“Pidió su formato”', tag: 'Resuelta' },
          { icon: 'clock', tone: 'coral', text: 'Quedan 2 h para responder', small: 'Ventana de 24 horas de WhatsApp' },
        ],
        shot: 'Bandeja de Mensajes en MacBook Pro.',
      },
    ],
    flow: [
      ['moon', 'Un paciente escribe a las 11 p.m.', 'A tu mismo número de WhatsApp, como siempre.'],
      ['zap', 'Recibe el menú y elige', 'Agendar, reagendar o hablar con el doctor. Si quiere cita, ve días y horas libres.'],
      ['inbox', 'Lo demás espera a tu equipo', 'En Mensajes, con su motivo. Al resolverlo, el menú retoma.'],
    ],
    objections: [
      ['¿Tengo que cambiar de número?', 'No. Funciona con tu número actual de WhatsApp Business y tus pacientes no notan el cambio.'],
      ['¿Y si el paciente quiere hablar con una persona?', 'Elige “Hablar con doctor” y el chat pasa a Mensajes. Cuando tu equipo entra, el menú se hace a un lado.'],
      ['¿Cuánto tiempo se guardan los chats?', 'Tú eliges, de 30 días a 10 años. Y puedes borrar una conversación si el paciente lo pide.'],
    ],
    proof: [PROOF_DEMO, PROOF_TRIAL, ['Escríbenos por WhatsApp', 'Así ves la experiencia del lado del paciente.', 'Abrir WhatsApp', whatsapp('funciones')]],
    note: 'Es un menú automático, no un chatbot con IA. La aprobación de tus mensajes depende de Meta y normalmente tarda como un día.',
    faqs: [
      ['¿Tengo que cambiar mi número de WhatsApp?', 'No. Conservas tu mismo número y tus pacientes no notan el cambio.'],
      ['¿El asistente agenda citas solo?', 'No. Las solicitudes llegan a Por confirmar y tu equipo decide.'],
      ['¿Qué pasa fuera de horario?', 'El menú responde a cualquier hora. Lo que necesita a una persona espera en Mensajes hasta que tu equipo entra.'],
      ['¿Puedo seguir usando WhatsApp Business en mi celular?', 'Sí. Conectas tu número con el inicio de sesión de Meta y puedes seguir usando la app.'],
    ],
    related: others('Kensa Responde'),
  },

  agenda: {
    video: 'agenda',
    path: '/producto/agenda/',
    name: 'Kensa Agenda',
    icon: 'calendar',
    wa: 'funciones',
    h1: ['Sin empalmes.', 'Y los huecos se vuelven a ofrecer'],
    lead: 'La agenda conoce tus horarios, tus días cerrados y la duración de cada cita. Cuando alguien cancela, tu equipo ofrece el horario a la lista de espera, uno por uno.',
    chips: [
      { icon: 'calendar', tone: 'blue', small: 'Se liberó un horario', text: 'Vie 30 · 10:00 a.m.' },
      { icon: 'clock', tone: 'coral', text: 'Por confirmar', badge: '3' },
      { icon: 'check', tone: 'green', small: 'Confirmada', text: 'Aviso enviado por WhatsApp' },
      { icon: 'send', tone: 'coral', small: 'Lista de espera', text: 'Oferta enviada a 1 de 4' },
    ],
    hero: { what: 'Agenda semanal con citas confirmadas y por confirmar', frame: 'Buscar en el tablero: Agenda semanal', mockup: 'MacBook Pro de frente' },
    trust: ['Vista de día, semana y mes', 'Aviso por WhatsApp al confirmar', 'Lista de espera', 'Respeta tu zona horaria'],
    ba: {
      title: ['Una agenda que', 'no se llena de huecos'],
      before: [
        'Dos pacientes a la misma hora, y alguien se entera en la sala de espera.',
        '“Alguien canceló y me pongo a llamar.”',
        'Confirmar una cita es una llamada o un mensaje más.',
      ],
      after: [
        'La agenda no deja empalmar citas y respeta tus días cerrados.',
        'Tu equipo elige a quién ofrecer el horario y Kensa manda las ofertas una por una.',
        'Confirmar es un clic, y el aviso le llega al paciente por WhatsApp.',
      ],
    },
    featsTitle: ['Tus horarios,', 'tus reglas'],
    feats: [
      {
        h: 'Configúrala una vez',
        p: 'Horario de atención, duración de cada tipo de cita, días cerrados y zona horaria. Ves el día, la semana o el mes.',
        pills: ['Duración por cita', 'Días cerrados', 'Zona horaria'],
        cards: [
          { icon: 'clock', tone: 'blue', text: 'Lun a vie · 9:00 a 19:00', small: 'Horario de atención' },
          { icon: 'calendar', tone: 'coral', text: '24 y 25 de diciembre', small: 'Días cerrados', tag: 'Cerrado', tagTone: 'coral' },
          { icon: 'file', tone: 'green', text: 'Primera vez · 45 min', small: 'Seguimiento · 30 min' },
        ],
        shot: 'Configuración de horarios, sin dispositivo (Glass claro).',
      },
      {
        h: 'Todas las solicitudes, en un solo lugar',
        p: 'Las de WhatsApp y las de tu página llegan a Por confirmar. Recepción también registra citas nuevas desde la agenda.',
        pills: ['WhatsApp', 'Tu página de Kensa Contigo', 'Citas de recepción'],
        cards: [
          { icon: 'chat', tone: 'blue', text: 'Desde WhatsApp', small: 'Jorge H. · lun 12:30', tag: 'Por confirmar', tagTone: 'coral' },
          { icon: 'browser', tone: 'blue', text: 'Desde tu página', small: 'Mariana L. · vie 10:00', tag: 'Por confirmar', tagTone: 'coral' },
          { icon: 'users', tone: 'green', text: 'Registrada por recepción', small: 'Sofía M. · mar 16:00', tag: 'Confirmada' },
        ],
        shot: 'S36 Solicitudes por confirmar, sin dispositivo.',
      },
      {
        h: 'Confirmar es un clic',
        p: 'Al confirmar, el paciente recibe el aviso por WhatsApp. Sin llamadas de seguimiento.',
        pills: ['Aviso automático', 'Sin llamadas'],
        cards: [
          { icon: 'check', tone: 'green', text: 'Cita confirmada', small: 'Vie 30 · 10:00 a.m.' },
          { icon: 'chat', tone: 'blue', text: 'Tu cita quedó confirmada', small: 'WhatsApp al paciente', tag: 'Enviado' },
        ],
        shot: 'S40 Detalle de cita, sin dispositivo.',
      },
      {
        h: 'Una cancelación ya no es un hueco perdido',
        p: 'Tu equipo elige a quién ofrecer el horario y en qué orden. Kensa manda las ofertas una por una y agenda la cita cuando alguien acepta.',
        pills: ['Tu equipo elige', 'Solo en horario de atención', 'Solo a quien aceptó recibir ofertas'],
        cards: [
          { icon: 'calendar', tone: 'coral', text: 'Se liberó vie 10:00', small: 'Canceló Ana P.' },
          { icon: 'send', tone: 'blue', text: 'Oferta a Luis G.', small: '1 de 4 en la lista', tag: 'Enviada', tagTone: 'blue' },
          { icon: 'check', tone: 'green', text: 'Luis aceptó', small: 'La cita se agendó', tag: 'Ocupado' },
        ],
        shot: 'Lista de espera con una oferta en curso, sin dispositivo.',
      },
    ],
    flow: [
      ['refresh', 'Alguien cancela', 'El horario queda libre en tu agenda.'],
      ['send', 'Tu equipo ofrece el horario', 'Elige a quién y en qué orden; Kensa manda las ofertas por WhatsApp, una por una.'],
      ['check', 'Alguien acepta', 'La cita se agenda y el horario vuelve a estar ocupado.'],
    ],
    objections: [
      ['¿Puedo seguir registrando citas por teléfono?', 'Sí. Recepción registra citas nuevas desde la agenda, junto a las que llegan por WhatsApp y por tu página.'],
      ['¿La lista de espera manda ofertas sola?', 'No. Tu equipo elige a quién ofrecerle el horario. Las ofertas salen una por una y solo en tu horario de atención.'],
      ['¿Tengo varias sucursales?', 'Cada sucursal tiene su calendario y su horario, y los ves desde la misma cuenta.'],
    ],
    proof: [PROOF_DEMO, PROOF_TRIAL, ['Descarga la agenda en Excel', 'Si todavía no quieres software, empieza con nuestra plantilla gratuita.', 'Ver la plantilla', '/recursos/agenda-citas-medicas-excel/']],
    note: 'Los horarios se validan al agendar. Un espacio libre en el calendario no es disponibilidad garantizada.',
    faqs: [...FAQ_AGENDA.slice(0, 3), ...FAQ_LISTA_DE_ESPERA.slice(0, 2)],
    related: others('Kensa Agenda'),
  },

  papeles: {
    video: 'formatos',
    path: '/producto/formatos/',
    name: 'Kensa Formatos',
    icon: 'file',
    wa: 'formatos',
    h1: ['El paciente llena sus datos', 'una sola vez'],
    lead: 'Mandas los formatos de la visita por WhatsApp, correo o enlace. El paciente los llena y firma desde su celular, y sus datos pasan solos a cada documento.',
    chips: [
      { icon: 'send', tone: 'blue', small: 'Enviado por WhatsApp', text: 'Ficha + consentimiento' },
      { icon: 'zap', tone: 'coral', text: 'Se reutiliza en campos iguales' },
      { icon: 'check', tone: 'green', small: 'Ficha de identificación', text: 'Lista' },
      { icon: 'pen', tone: 'coral', small: 'Consentimiento informado', text: 'Firmado en el celular' },
    ],
    hero: { what: 'Paciente llenando sus documentos en el celular, junto a Preparar visitas', frame: 'Buscar en el tablero: formulario del paciente + Preparar visitas', mockup: 'iPhone 17 Pro + MacBook Pro (diseño de dos dispositivos)' },
    trust: ['7 formatos listos o los tuyos', 'Sin descargar nada', 'Firma con el dedo', 'Enlaces que vencen a los 7 días'],
    ba: {
      title: ['Menos papel,', 'más consulta'],
      before: [
        '“Papel, escanear, volver a capturar.”',
        'El paciente escribe su nombre seis veces en la sala de espera.',
        'La consulta empieza tarde porque faltan formatos.',
      ],
      after: [
        'Los formatos llegan al celular antes de la visita.',
        'Lo escribe una vez y se llena en todo el paquete.',
        'Ves la noche anterior qué le falta a cada cita.',
      ],
    },
    featsTitle: ['De tu formato', 'al documento firmado'],
    feats: [
      {
        h: 'Empieza con 7 formatos o con los tuyos',
        p: 'Ficha de identificación, historia clínica, consentimiento informado y más, o sube tu PDF, escaneo o foto y Kensa detecta los campos.',
        pills: ['Con base en NOM-004 y LFPDPPP', 'PDF, escaneo o foto', 'Los apruebas antes de usarlos'],
        cards: [
          { icon: 'file', tone: 'blue', text: 'Ficha de identificación', tag: 'Lista' },
          { icon: 'file', tone: 'blue', text: 'Consentimiento informado', tag: 'Lista' },
          { icon: 'upload', tone: 'coral', text: 'Tu formato de antecedentes.pdf', small: '14 campos detectados', tag: 'Por revisar', tagTone: 'coral' },
        ],
        shot: 'Mis documentos, sin dispositivo (Glass claro).',
      },
      {
        h: 'Lo llenan en su celular, a su ritmo',
        p: 'Abren su enlace, sin descargar nada. Pueden guardar y seguir después, y firman con el dedo.',
        pills: ['Sin descargar nada', 'Guardan y siguen después', 'Firma con el dedo'],
        cards: [
          { icon: 'phone', tone: 'blue', text: 'Completa tus documentos', small: '2 de 3 listos' },
          { icon: 'pen', tone: 'green', text: 'Firma aquí', small: 'Consentimiento informado', tag: 'Firmado' },
        ],
        shot: 'Formulario del paciente, en iPhone 17 Pro.',
      },
      {
        h: 'Lo escriben una vez, se llena en todo el paquete',
        p: 'Nombre, fecha de nacimiento y contacto pasan solos a cada formato de la visita. La edad se calcula sola y nada se sobrescribe.',
        pills: ['Se escribe una vez', 'La edad se calcula sola', 'Nunca sobrescribe'],
        cards: [
          { icon: 'zap', tone: 'coral', text: 'María Fernanda López', small: 'Llenado en 4 formatos' },
          { icon: 'calendar', tone: 'blue', text: 'Edad: 34 años', small: 'Calculada con su fecha de nacimiento' },
        ],
        shot: 'Autollenado con la vista previa, sin dispositivo.',
      },
      {
        h: 'Mañana, a la vista',
        p: 'Preparar visitas abre en las citas de mañana: si está confirmada, en qué van sus documentos y el siguiente paso de cada una.',
        pills: ['Un siguiente paso por cita', 'Estados tal cual'],
        cards: [
          { icon: 'clipboard', tone: 'green', text: '9:00 · Daniela O.', small: 'Documentos llenados', tag: 'Lista' },
          { icon: 'clipboard', tone: 'coral', text: '10:30 · Fernando A.', small: 'Enviado, sin abrir', tag: 'Reenviar', tagTone: 'coral' },
          { icon: 'clipboard', tone: 'blue', text: '12:00 · Paola R.', small: 'Sin documentos', tag: 'Preparar', tagTone: 'blue' },
        ],
        shot: 'Preparar visitas, en MacBook Pro.',
      },
    ],
    flow: [
      ['send', 'Mandas los documentos', 'Por WhatsApp, correo o enlace. Confirmas el destinatario antes de enviar.'],
      ['phone', 'El paciente llena y firma', 'Desde su celular, a su ritmo. Lo escribe una vez y se llena en todo el paquete.'],
      ['check', 'Llega listo a la consulta', 'Ves la noche anterior qué falta, y los documentos pasan al expediente.'],
    ],
    objections: [
      ['¿Mis pacientes van a saber usarlo?', 'Abren un enlace y llenan una página, uno tras otro. No descargan nada y pueden guardar y seguir después.'],
      ['¿Los formatos cumplen la NOM-004?', 'Están estructurados conforme a la NOM-004 y la LFPDPPP 2025, no certificados. Tu clínica los revisa y los aprueba.'],
      ['¿La firma en el celular es firma electrónica?', 'Queda ligada al expediente, pero no es una firma electrónica certificada.'],
    ],
    proof: [PROOF_DEMO, PROOF_TRIAL, ['Descarga un formato gratis', 'Ficha de identificación, historia clínica y consentimiento informado, listos para imprimir.', 'Ver los formatos', '/recursos/']],
    note: '“Enviado” no significa “recibido”, y “llenado” no es revisión clínica. Kensa muestra cada estado tal cual.',
    faqs: [
      ['¿Puedo usar mis propios formatos?', 'Sí. Sube un PDF, un escaneo o una foto de hasta 20 páginas. Kensa detecta los campos y tu equipo los revisa antes de usarlos.'],
      ['¿Cuánto dura el enlace del paciente?', 'Cada enlace es personal y vence a los 7 días. Al enviar, se cierra.'],
      ['¿El autollenado copia datos de visitas anteriores?', 'No. Funciona dentro del paquete de una visita y nunca entre pacientes.'],
      ['¿Qué pasa si el paciente no termina?', 'Su avance se guarda. En Preparar visitas ves qué le falta y puedes reenviar el enlace.'],
    ],
    related: others('Kensa Formatos'),
  },

  expedientes: {
    video: 'expedientes',
    path: '/producto/expedientes/',
    name: 'Kensa Expedientes',
    icon: 'shield',
    wa: 'funciones',
    h1: ['Expediente clínico electrónico,', 'firmado y protegido'],
    lead: 'Los formatos de cada visita quedan firmados con cédula verificada, bloqueados y sellados. Si alguien pregunta, compruebas que nadie los cambió y ves quién los abrió.',
    chips: [
      { icon: 'pen', tone: 'blue', small: 'Dra. Ana Robles', text: 'Firmado con cédula verificada' },
      { icon: 'lock', tone: 'coral', small: 'Registro 42', text: 'Firmado y bloqueado' },
      { icon: 'shield', tone: 'green', small: 'Huella SHA-256', text: 'Sellado' },
      { icon: 'eye', tone: 'blue', small: 'Historial', text: 'Recepción vio el PDF · 10:12' },
    ],
    hero: { what: 'Expediente sellado con su huella digital y documentos', frame: 'Buscar en el tablero: Expediente sellado', mockup: 'MacBook Pro de frente' },
    trust: ['Firma con cédula verificada', 'Bloqueo permanente', 'Huella SHA-256', 'Historial de accesos'],
    ba: {
      title: ['Listo para', 'cualquier auditoría'],
      before: [
        '“¿Aguantaríamos una auditoría?”',
        'Expedientes que alguien puede editar después, sin dejar rastro.',
        'Nadie sabe quién abrió qué documento.',
      ],
      after: [
        '“Firmado y bloqueado” significa terminado.',
        'Una corrección se agrega como nota firmada; el original no cambia.',
        'Cada acceso queda registrado: quién vio o descargó cada documento.',
      ],
    },
    featsTitle: ['Del borrador', 'al expediente sellado'],
    feats: [
      {
        h: 'Firmado significa terminado',
        p: 'El profesional revisa las respuestas del paciente, completa lo clínico, firma con su cédula verificada y vuelve a escribir su contraseña.',
        pills: ['Cédula verificada', 'Contraseña al firmar'],
        cards: [
          { icon: 'file', tone: 'blue', text: 'Nota de evolución', small: 'Revisada' },
          { icon: 'pen', tone: 'green', text: 'Firmar y bloquear', small: 'Dra. Ana Robles · Céd. verificada', tag: 'Firmado' },
        ],
        shot: 'Firmar y bloquear, sin dispositivo.',
      },
      {
        h: 'Una corrección no borra el original',
        p: 'Para corregir algo, se agrega una nota posterior firmada. Lo firmado antes se queda tal cual.',
        pills: ['Nota posterior firmada', 'Bloqueo permanente'],
        cards: [
          { icon: 'lock', tone: 'coral', text: 'Original · 12 dic', small: 'Firmado y bloqueado' },
          { icon: 'pen', tone: 'blue', text: 'Nota posterior · 14 dic', small: 'Firmada por la Dra. Robles', tag: 'Agregada', tagTone: 'blue' },
        ],
        shot: 'Expediente con nota posterior, sin dispositivo.',
      },
      {
        h: 'Sellado contra cambios',
        p: 'Cada expediente bloqueado lleva una huella SHA-256 encadenada a las anteriores. Cualquiera puede confirmar que un PDF coincide con el original, sin ver su contenido.',
        pills: ['Huella SHA-256', 'Página de verificación'],
        cards: [
          { icon: 'shield', tone: 'green', text: 'El documento coincide', small: 'Verificación pública', tag: 'Íntegro' },
          { icon: 'file', tone: 'blue', text: 'a3f9…c41e', small: 'Huella del registro 42' },
        ],
        shot: 'Página de verificación de un documento, en Safari claro.',
      },
      {
        h: 'Quién vio qué, en una descarga',
        p: 'El historial guarda quién vio o descargó cada documento. El paquete de evidencia junta archivos, huellas e historial.',
        pills: ['Historial de accesos', 'Paquete de evidencia'],
        cards: [
          { icon: 'eye', tone: 'blue', text: 'Recepción vio el PDF', small: '15 dic · 10:12' },
          { icon: 'download', tone: 'coral', text: 'Paquete de evidencia', small: 'Archivos, huellas e historial', tag: 'Descargar', tagTone: 'blue' },
        ],
        shot: 'Historial de accesos, sin dispositivo.',
      },
    ],
    flow: [
      ['pen', 'El profesional firma', 'Con su cédula verificada y su contraseña.'],
      ['lock', 'El expediente se bloquea', 'Y se sella con una huella digital encadenada a las anteriores.'],
      ['shield', 'Lo puedes comprobar', 'Si te lo pide un auditor, una aseguradora o un abogado, demuestras que no cambió.'],
    ],
    objections: [
      ['¿Quién puede firmar?', 'Solo los profesionales cuya cédula revisó un administrador en el Registro Nacional de Profesionistas de la SEP.'],
      ['¿Está certificado?', 'Está sellado y se puede comprobar, pero no certificado. Todavía no hay un tercero que certifique la fecha.'],
      ['¿Puedo exportar un expediente?', 'Sí. Exportas el expediente completo en PDF, con respuestas y firmas.'],
    ],
    proof: [PROOF_DEMO, PROOF_TRIAL, ['Lee cómo protegemos los datos', 'Cifrado, accesos por rol y lo que hace cada parte.', 'Ver seguridad', '/seguridad/']],
    note: 'La verificación de cédula es una revisión manual del administrador, no una consulta automática al gobierno.',
    faqs: [
      ['¿Kensa es un software de expediente clínico electrónico completo?', 'No. Kensa guarda los documentos de cada visita: historia clínica, consentimientos, notas y formatos firmados. No incluye recetas ni odontograma, y funciona junto con el sistema clínico que ya usas.'],
      ['¿Está certificado en la NOM-024 o autorizado por COFEPRIS?', 'No. Kensa no tiene certificación NOM-024. Si un convenio o una institución te la exige, necesitas un sistema certificado. Lo explicamos en la guía de expediente clínico electrónico y NOM-024.'],
      ['¿El expediente digital es válido en México?', 'Sí. La NOM-004 permite llevar el expediente en medios electrónicos y acepta la firma electrónica. El consultorio sigue siendo responsable de su contenido y de conservarlo al menos 5 años.'],
      ['¿Qué significa “sellado”?', 'Que cada expediente bloqueado lleva una huella SHA-256. Si el archivo cambia, la huella ya no coincide.'],
      ['¿Puedo corregir un expediente firmado?', 'Sí, con una nota posterior firmada. El original no cambia.'],
      ['¿La firma es una firma electrónica avanzada?', 'No. Queda ligada al profesional verificado y al expediente, pero no es una firma electrónica certificada.'],
    ],
    related: others('Kensa Expedientes'),
  },
};

// Real screenshots for each module page: the hero (desktop in a window, optional phone) and one per feature row.
// A row without an image keeps its UI vignette (the review message has no capture yet).
const IMAGES = {
  contigo: {
    hero: { img: shot('contigo-pagina', 'win'), phone: shot('contigo-agendar-movil', 'phone'), url: 'holakensa.com/c/clinica-valle-norte' },
    feats: [shot('contigo-servicios-movil', 'phone'), shot('contigo-solicitud-movil', 'phone'), shot('por-confirmar', 'panel'), null],
  },
  responde: {
    hero: { img: shot('mensajes-conversacion', 'win') },
    feats: [shot('wa-asistente'), shot('wa-envio'), shot('por-confirmar', 'panel'), shot('mensajes')],
  },
  agenda: {
    hero: { img: shot('agenda-semana', 'win') },
    feats: [shot('horario'), shot('por-confirmar', 'panel'), shot('detalle-cita', 'panel'), shot('revisar-oferta', 'panel')],
  },
  papeles: {
    hero: { img: shot('enviar-documentos', 'win') },
    feats: [shot('mis-documentos'), shot('paciente-formato'), shot('autollenado'), shot('preparar-visitas-recorte')],
  },
  expedientes: {
    hero: { img: shot('visita-firmada', 'win') },
    feats: [shot('registro-sellado'), shot('nota-posterior'), shot('comprobar', 'panel'), shot('historial')],
  },
};
for (const [k, v] of Object.entries(IMAGES)) {
  Object.assign(MODULES[k].hero, v.hero);
  MODULES[k].feats.forEach((f, i) => { if (v.feats[i]) f.img = v.feats[i]; });
}
