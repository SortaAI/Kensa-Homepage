/**
 * Locally and on any static host, `npm run build` writes the whole site to out/ as plain
 * HTML, CSS and JS. On Vercel (which builds this as a Next.js project) the pages are still
 * prerendered, but the build also keeps the /c/ rewrite below: Vercel ignores vercel.json
 * rewrites for Next.js projects, and Next can't rewrite in a static export.
 *
 * /cookies-region.json tells the cookie banner which version to show. Visitors that Vercel
 * places in Mexico get cookies-region-mx.json; everyone else, and any host without this
 * rewrite, gets the file that asks first (Aceptar / Solo esenciales).
 *
 * /c/<clinic> is each clinic's public booking page (Kensa Contigo), served by the API.
 */
const API = 'https://sortawa-fkfqapbtezdvbsg6.canadacentral-01.azurewebsites.net';
const onVercel = Boolean(process.env.VERCEL);

// The email signup on the template guides (lib/suscripcion.js) shows in previews and locally.
// Set this to true, together with the approved lines in content/legal/privacidad.json, to
// open it on the live site.
const SIGNUP_LIVE = false;

const nextConfig = {
  ...(onVercel ? {} : { output: 'export' }),
  trailingSlash: true,
  // Server routes (route.mjs) exist only on Vercel; a static export can't include them. Keep that
  // exact name: with one like route.vercel.js, Next skips a file that the deployment needs.
  pageExtensions: onVercel ? ['mjs', 'jsx', 'js'] : ['jsx', 'js'],
  // Places for videos that aren't recorded yet show everywhere except the live site.
  env: {
    NEXT_PUBLIC_PENDING_VIDEOS: process.env.VERCEL_ENV === 'production' ? '' : '1',
    NEXT_PUBLIC_SUSCRIPCION: SIGNUP_LIVE || process.env.VERCEL_ENV !== 'production' ? '1' : '',
  },
  images: { unoptimized: true },
  ...(onVercel && {
    async rewrites() {
      return {
        // Before the static files, or public/cookies-region.json would always win.
        beforeFiles: [
          {
            source: '/cookies-region.json',
            has: [{ type: 'header', key: 'x-vercel-ip-country', value: 'MX' }],
            destination: '/cookies-region-mx.json',
          },
        ],
        afterFiles: [{ source: '/c/:path*', destination: `${API}/c/:path*` }],
      };
    },
  }),
};

export default nextConfig;
