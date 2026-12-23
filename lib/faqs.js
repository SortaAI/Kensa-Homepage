// FAQ copy shown on the pages, shared with their FAQPage structured data so both always match.
export const FAQ_INICIO = [
  ['¿Mis pacientes tienen que descargar algo?', 'No. Usan WhatsApp y el navegador de su celular.'],
  [
    '¿Kensa agenda citas sin que nadie las revise?',
    'No. Las solicitudes llegan a Por confirmar y tu equipo decide. Recepción también puede registrar una cita nueva directamente en la agenda.',
  ],
  [
    '¿Puedo usar mis propios formatos?',
    'Sí. Subes un PDF o una foto, Kensa detecta los campos y tu equipo los revisa. También puedes empezar con la biblioteca de 7 formatos.',
  ],
  ['¿Podemos probarlo sin datos reales?', 'Sí. El modo de prueba con datos de práctica siempre está disponible.'],
];

export const FAQ_PRECIOS = [
  ['¿El precio es por clínica o por consultorio?', 'Por consultorio o sucursal, es decir, por ubicación física. Estándar cuesta $1,499 MXN al mes + IVA por ubicación; dos sucursales pagan $2,998 MXN + IVA. No cobramos por usuario ni limitamos las citas.'],
  ['¿Cómo funciona el precio fundador?', 'Las primeras 10 ubicaciones que continúen con una suscripción de pago después del piloto obtienen el precio de $999 MXN al mes + IVA por ubicación. Se mantiene fijo mientras su suscripción siga activa.'],
  ['¿Cuándo empieza mi prueba gratis?', 'Cuando tu clínica ya está lista para usar Kensa, no el día que te registras. La prueba estándar dura 14 días y el piloto de clínicas fundadoras dura 45 días, sin costo de suscripción.'],
  ['¿Los mensajes de WhatsApp están incluidos?', 'No. Meta cobra algunos mensajes directamente a tu clínica, con su propio método de pago. Kensa no cobra comisión. Estos cargos pueden aplicarse también durante la prueba o el piloto. Como estimación orientativa, una clínica con unas 350 visitas al mes puede gastar entre $175 y $550 MXN al mes en mensajes; el total depende de los mensajes que envíes y de las tarifas vigentes de Meta. Tu equipo puede seguir usando la app de WhatsApp Business como siempre.'],
  ['¿Tengo que cambiar mi número de WhatsApp?', 'No. Conservas tu mismo número y tus pacientes no notan el cambio. Tu equipo puede seguir usando la app de WhatsApp Business.'],
  ['¿Kensa reemplaza mi sistema actual?', 'No. Funciona junto con lo que ya usas.'],
  ['¿Hay contrato de permanencia?', 'No hay plazo forzoso. Pagas mes a mes y puedes cancelar cuando quieras. El uso del servicio se rige por nuestros Términos de Servicio.'],
  ['¿Emiten factura?', 'Sí. Los precios están expresados en pesos mexicanos, más IVA.'],
];

export const FAQ_LISTA_DE_ESPERA = [
  [
    '¿Manda ofertas sola?',
    'No. Tu equipo elige a quién ofrecerle el horario y en qué orden. Kensa manda las ofertas una por una y agenda la cita cuando alguien acepta.',
  ],
  [
    '¿El paciente tiene que aceptar recibir ofertas?',
    'Sí. Solo reciben ofertas quienes aceptaron por WhatsApp, y pueden darse de baja cuando quieran.',
  ],
  ['¿Se mandan ofertas en la noche o en fin de semana?', 'No. Solo salen dentro del horario de atención de tu clínica.'],
  ['¿Qué ve el paciente en la oferta?', 'Una página segura con la clínica, la hora y la duración. Nada de información clínica.'],
  [
    '¿Necesito algo de Meta para usarla?',
    'Sí. El mensaje de oferta debe estar aprobado por Meta. Lo mandas a aprobación desde Kensa y normalmente tarda como un día.',
  ],
];

export const FAQ_AGENDA = [
  ['¿Qué es un software de agenda médica?', 'Un programa en línea donde el consultorio registra, confirma y reagenda citas. En Kensa ves el día, la semana o el mes, no se empalman citas, se respetan tus días cerrados y el paciente recibe un aviso por WhatsApp cuando confirmas.'],
  ['¿Hay una agenda médica gratis?', 'Kensa no es gratis, pero la prueba estándar dura 14 días y el piloto de clínicas fundadoras 45 días, sin costo de suscripción. Si prefieres empezar sin software, descarga nuestra agenda de citas médicas en Excel.'],
  ['¿Cuánto cuesta?', 'Estándar cuesta $1,499 MXN al mes + IVA por consultorio o sucursal. No cobramos por usuario ni limitamos las citas.'],
  ['¿Mis pacientes pueden pedir cita por WhatsApp?', 'Sí. El asistente les muestra un menú para agendar, reagendar o hablar con el doctor. Las solicitudes llegan a Por confirmar y tu equipo decide; Kensa no agenda citas sin que alguien las confirme.'],
  ['¿Tengo que cambiar mi número de WhatsApp?', 'No. Conservas tu mismo número y tus pacientes no notan el cambio.'],
];

export const FAQ_CONTIGO = [
  ['¿Qué es Kensa Contigo?', 'La parte de Kensa que ven tus pacientes: una página pública de tu clínica conectada a tu agenda, donde piden su cita en línea, y una invitación por WhatsApp a dejar una reseña en Google después de cada visita atendida.'],
  ['¿Tiene costo extra?', 'No. Contigo viene incluido en todos los planes de Kensa. Los mensajes de WhatsApp que Meta cobra se pagan aparte, como el resto de los mensajes de tu clínica.'],
  ['¿Puedo seguir en Doctoralia u otro directorio?', 'Sí. Puedes conservar tu perfil y poner el enlace de tu página donde te encuentran tus pacientes. Las citas que lleguen por tu página entran a tu agenda en Kensa.'],
  ['¿El paciente elige al doctor?', 'No. Elige sucursal, tipo de cita y horario. Recepción asigna al doctor al confirmar.'],
  ['¿Se muestran calificaciones en mi página?', 'No. Las reseñas quedan en tu perfil de Google. Kensa no muestra calificaciones en tu página, porque Google no permite marcar reseñas recopiladas en otro lugar.'],
  ['¿Qué pasa si dos personas piden la misma hora?', 'La página revisa el horario otra vez al enviar. Si alguien ya lo pidió, le pide al paciente elegir otro.'],
];

// FAQs shown on feature pages, keyed by the feature slug used in FuncionPlantilla.
export const FAQ_FUNCIONES = { agenda: FAQ_AGENDA };
