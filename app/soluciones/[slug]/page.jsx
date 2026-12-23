import ModulePage from '@/components/site/ModulePage';
import { SOLUCIONES } from '@/lib/soluciones';
import { pageMeta } from '@/lib/seo';
import JsonLd from '@/components/site/JsonLd';
import { graph, webPage, breadcrumbs, faqPage } from '@/lib/schema';

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(SOLUCIONES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return pageMeta(SOLUCIONES[slug].path);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const m = SOLUCIONES[slug];
  return (
    <>
      <JsonLd data={graph(webPage(m.path, 'WebPage'), breadcrumbs([[m.name, m.path]]), faqPage(m.path, m.faqs))} />
      <ModulePage m={m} />
    </>
  );
}
