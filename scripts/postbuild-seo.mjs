import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist/kalazanti-website/browser');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error(`Hiba: nem található a buildelt index.html: ${indexPath}`);
  process.exit(1);
}

const siteUrl = (process.env.SITE_URL || 'https://kalazanti.hu').replace(/\/+$/, '');

const routes = [
  {
    path: 'programok',
    title: 'Programok és Csapatnaptár | 412. Kalazanti Cserkészcsapat',
    description:
      'Tekintsd meg a 412. Kalazanti Szent József Cserkészcsapat aktuális programjait, portyáit, rajprogramjait és csapatnaptárát!',
    robots: 'noindex, nofollow',
  },
  {
    path: 'hirek',
    title: 'Hírek és Beszámolók | 412. Kalazanti Cserkészcsapat',
    description:
      'Legfrissebb hírek, tábori beszámolók, krónikák és felhívások a 412. Kalazanti Szent József Cserkészcsapat életéből.',
    robots: 'noindex, nofollow',
  },
  {
    path: 'kapcsolat',
    title: 'Kapcsolat és Elérhetőségek | 412. Kalazanti Cserkészcsapat',
    description:
      'Lépj kapcsolatba a 412. Kalazanti Szent József Cserkészcsapattal! Székhely: 1165 Budapest, Pilóta utca 27., e-mail: 412@cserkesz.hu.',
    robots: 'noindex, nofollow',
  },
  {
    path: 'tamogatas',
    title: 'Támogatás és Adományozás | 412. Kalazanti Cserkészcsapat',
    description:
      'Támogasd a 412. Kalazanti Szent József Cserkészcsapatot és alapítványát online adománnyal vagy adód 1%-ával!',
    robots: 'noindex, nofollow',
  },
  {
    path: 'rolunk',
    title: 'Rólunk | 412. Kalazanti Szent József Cserkészcsapat',
    description:
      'Ismerd meg a 412. Kalazanti Szent József Cserkészcsapat történetét, közösségét és hagyományait 1989 óta Mátyásföldön.',
    robots: 'noindex, nofollow',
  },
];

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyRouteMeta(baseHtml, route) {
  const canonicalUrl = route.path ? `${siteUrl}/${route.path}` : `${siteUrl}/`;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  const robots = escapeHtml(route.robots);

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${description}">`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      `<meta name="robots" content="${robots}">`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}">`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${title}">`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${description}">`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}">`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${title}">`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${description}">`
    );
}

const baseHtml = fs.readFileSync(indexPath, 'utf8');

for (const route of routes) {
  const routeDir = path.join(distDir, route.path);
  fs.mkdirSync(routeDir, { recursive: true });
  const routeHtml = applyRouteMeta(baseHtml, route);
  fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
  console.log(`SEO útvonal legenerálva: /${route.path}/index.html`);
}

// 404.html SPA fallback GitHub Pages-hez (noindex, hogy a hibás URL-ek ne indexelődjenek)
const notFoundHtml = applyRouteMeta(baseHtml, {
  path: '',
  title: '404 – Az oldal nem található | 412. Kalazanti Cserkészcsapat',
  description: 'A keresett oldal nem található a 412. Kalazanti Szent József Cserkészcsapat weboldalán.',
  robots: 'noindex, nofollow',
});
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
console.log('SEO 404.html legenerálva.');
