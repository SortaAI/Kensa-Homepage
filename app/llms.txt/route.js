import { PAGES, SITE } from '@/lib/seo';
import { readContent, readIndex } from '@/lib/content';

export const dynamic = 'force-static';

// A plain-text map of the site for AI assistants and answer engines (llmstxt.org).
export function GET() {
  const skip = new Set(['/recursos/', '/privacidad/', '/terminos/']);
  const name = (t) => t.replace(/ \| Kensa$/, '');
  const product = Object.entries(PAGES)
    .filter(([path]) => !skip.has(path))
    .map(([path, p]) => `- [${name(p.title)}](${SITE}${path}): ${p.description}`);
  const guides = readIndex().groups.flatMap((g) =>
    g.entries.map((e) => `- [${e.title}](${SITE}/recursos/${e.slug}/): ${e.summary}`),
  );
  const body = [
    '# Kensa',
    '',
    '> Kensa es software para la recepción de clínicas y consultorios en México. Conecta las solicitudes de los pacientes (por WhatsApp o desde recepción), la agenda, la lista de espera y los formatos médicos: el equipo confirma cada cita, el paciente llena y firma desde su celular, y el doctor firma un expediente sellado. La prueba gratis dura 14 días en el plan Estándar ($1,499 MXN + IVA al mes por ubicación) y 45 días para clínicas fundadoras ($999 MXN + IVA al mes por ubicación).',
    '',
    'El asistente de WhatsApp es un menú automático, no un chatbot con IA, y no agenda citas sin que el equipo de la clínica confirme. Funciona con el número actual de WhatsApp Business de la clínica.',
    '',
    '## Producto',
    '',
    ...product,
    '',
    '## Guías y plantillas gratis',
    '',
    ...guides,
    '',
    '## Legal',
    '',
    `- [Aviso de privacidad](${SITE}/privacidad/)`,
    `- [Términos de servicio](${SITE}/terminos/)`,
    '',
    '## Contacto',
    '',
    '- Correo: contacto@holakensa.com',
    `- Agenda una demostración: ${SITE}/contacto/`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
