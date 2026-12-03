import { SITE } from '@/lib/seo';

// Named authors for guides. A guide picks one with "author": "<key>" in its JSON
// (content/recursos/<slug>.json); guides without it keep the "Equipo de Kensa" byline.
// Every fact here must also be true on /quien-lo-hace/.
export const AUTHORS = {
  emiliano: {
    id: 'emiliano',
    name: 'Emiliano Rodríguez',
    jobTitle: 'Fundador de Kensa',
    role: 'Fundador · Ex técnico de atención al paciente',
    url: '/quien-lo-hace/',
    image: '/img/emiliano-rodriguez.webp',
    // Shown in the "Sobre el autor" box at the end of the guide.
    bio: 'Emiliano Rodríguez es el fundador de Kensa. Trabajó como técnico de atención al paciente y vio de cerca cómo recepción llena la historia clínica, el consentimiento y el aviso de privacidad de cada visita. Hoy estudia ciencias computacionales y construye Kensa desde la frontera entre El Paso y Ciudad Juárez, junto con los consultorios que lo usan.',
    // How the guide was made. Shown under the bio.
    method: 'Escribe estas guías a partir del texto de las normas publicado en el Diario Oficial de la Federación y las revisa cuando cambian. Son material informativo para el equipo del consultorio, no asesoría legal ni médica.',
    sameAs: [],
  },
};

export function authorFor(post) {
  return (post && post.author && AUTHORS[post.author]) || null;
}

// schema.org Person for a guide's author. Same @id as the Person on /quien-lo-hace/.
export function authorSchema(a) {
  return {
    '@type': 'Person',
    '@id': `${SITE}${a.url}#${a.id}`,
    name: a.name,
    jobTitle: a.jobTitle,
    url: SITE + a.url,
    image: SITE + a.image,
    description: a.bio,
    worksFor: { '@id': `${SITE}/#organization` },
    ...(a.sameAs.length ? { sameAs: a.sameAs } : {}),
  };
}
