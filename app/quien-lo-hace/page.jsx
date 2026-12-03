import CostaQuienLoHace from '@/components/site/CostaQuienLoHace';
import { pageMeta } from '@/lib/seo';
import JsonLd from '@/components/site/JsonLd';
import { graph, webPage, breadcrumbs } from '@/lib/schema';
import { AUTHORS, authorSchema } from '@/lib/authors';

export const metadata = pageMeta('/quien-lo-hace/');

export default function Page() {
  return (
    <>
      <JsonLd data={graph(webPage('/quien-lo-hace/', 'AboutPage', { mainEntity: authorSchema(AUTHORS.emiliano) }), breadcrumbs([['Quién lo hace', '/quien-lo-hace/']]))} />
      <CostaQuienLoHace />
    </>
  );
}
