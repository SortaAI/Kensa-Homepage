import CostaContigo from '@/components/site/CostaContigo';
import { pageMeta } from '@/lib/seo';
import JsonLd from '@/components/site/JsonLd';
import { FAQ_CONTIGO } from '@/lib/faqs';
import { graph, webPage, breadcrumbs, faqPage } from '@/lib/schema';

export const metadata = pageMeta('/contigo/');

export default function Page() {
  return (
    <>
      <JsonLd data={graph(webPage('/contigo/', 'WebPage'), breadcrumbs([['Kensa Contigo', '/contigo/']]), faqPage('/contigo/', FAQ_CONTIGO))} />
      <CostaContigo />
    </>
  );
}
