// Avisa a Bing, Yandex y otros buscadores (IndexNow) de las URLs del sitemap publicado.
// Uso, después de cada deploy: node scripts/indexnow.mjs            (todas las URLs)
//                              node scripts/indexnow.mjs /para/x/  (solo esas rutas)
// Google no usa IndexNow; para Google sigue el sitemap y Search Console.
const HOST = 'www.holakensa.com';
const KEY = 'ce3f6655f41670a3bc35c8da0a396780';

const paths = process.argv.slice(2);
let urls;
if (paths.length) {
  urls = paths.map((p) => new URL(p, `https://${HOST}`).href);
} else {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} (${urls.length} URLs)`);
if (!res.ok && res.status !== 202) process.exit(1);
