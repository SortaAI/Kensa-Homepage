import ModulePage from '@/components/site/ModulePage';
import { MODULES } from '@/lib/modules';
import { pageMeta } from '@/lib/seo';
import JsonLd from '@/components/site/JsonLd';
import { graph, webPage, breadcrumbs, faqPage } from '@/lib/schema';

const m = MODULES.expedientes;
export const metadata = pageMeta(m.path);

export default function Page() {
  return (
    <>
      <JsonLd data={graph(webPage(m.path, 'WebPage'), breadcrumbs([['Producto', '/funciones/'], [m.name, m.path]]), faqPage(m.path, m.faqs))} />
      <ModulePage m={m} />
    </>
  );
}
