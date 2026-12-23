import { SITE } from '@/lib/seo';

export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    // The second one lists the clinics' public pages; the API writes it (see next.config.mjs).
    sitemap: [`${SITE}/sitemap.xml`, `${SITE}/c/sitemap.xml`],
    host: SITE,
  };
}
