// Demo videos: short screen recordings of the real app. Scripts for recording them are in the
// project's "Guiones para los videos de Kensa" doc.
//
// They play like GIFs: silent, looping, while on screen (see LoopVideo.jsx). They are MP4 files
// because a GIF of the same clip weighs several times more and shows fewer colors.
//
// To publish one: put the files in public/video/ (<id>.mp4 without sound, 1920x1080, ideally
// under 3 MB, and <id>.jpg with its first frame) and set `ready: true`. Until then its
// place shows a "Video pendiente" box in local and preview builds and nothing at all on the live
// site (see DemoVideo.jsx).
export const VIDEOS = {
  recorrido: {
    n: 1,
    title: 'Kensa en acción',
    line: 'Una paciente, de su solicitud a su expediente firmado.',
    length: '25 s',
    ready: false,
  },
  contigo: {
    n: 2,
    title: 'Una paciente pide su cita y tu equipo la confirma',
    line: 'De tu página pública a tu agenda.',
    length: '15 s',
    ready: false,
  },
  responde: {
    n: 3,
    title: 'Un mensaje de WhatsApp, atendido',
    line: 'El menú toma la solicitud y lo demás llega a Mensajes.',
    length: '15 s',
    ready: false,
  },
  agenda: {
    n: 4,
    title: 'Se cancela una cita y se vuelve a ocupar',
    line: 'De la cancelación a la oferta aceptada.',
    length: '15 s',
    ready: false,
  },
  formatos: {
    n: 5,
    title: 'Los documentos, llenos antes de la visita',
    line: 'Recepción los envía y la paciente los llena en su celular.',
    length: '20 s',
    ready: false,
  },
  expedientes: {
    n: 6,
    title: 'Firmar, bloquear y comprobar',
    line: 'Una nota de evolución queda sellada.',
    length: '12 s',
    ready: false,
  },
  'tus-formatos': {
    n: 7,
    title: 'Tu PDF se vuelve un formato digital',
    line: 'Lo subes, revisas los campos y queda listo.',
    length: '15 s',
    ready: false,
  },
};
