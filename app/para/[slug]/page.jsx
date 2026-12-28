import ModulePage from '@/components/site/ModulePage';
import { paraToModule } from '@/lib/paraModule';
import JsonLd from '@/components/site/JsonLd';
import { readContent } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import { graph, webPage, breadcrumbs, faqPage } from '@/lib/schema';

const SLUGS = [
  'consultorios-medicos', 'clinicas-dentales', 'psicologos', 'pediatras', 'ginecologos',
  'dermatologos', 'fisioterapeutas', 'nutriologos', 'clinicas-esteticas',
];
export const dynamicParams = false;
export function generateStaticParams() { return SLUGS.map((slug) => ({ slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return pageMeta(`/para/${slug}/`);
}
export default async function Page({ params }) {
  const { slug } = await params;
  const page = readContent('para', `${slug}.json`);
  const path = `/para/${slug}/`;
  const faq = page.faqs ? faqPage(path, page.faqs) : null;
  return <><JsonLd data={graph(webPage(path), breadcrumbs([[page.label, path]]), faq)} /><ModulePage m={paraToModule(page)} /></>;
}
