import {readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {applySeo, canonicalFor, siteOrigin} from './seo.mjs';
import {applyBiography, biographyScript} from './biography.mjs';
import {applyNothingPage, nothingFiles} from './nothing-page.mjs';
import {applyRoomDesign, roomFiles, roomRoute} from './room-design.mjs';
import {thirteenFiles} from './thirteen-reasons.mjs';
import {applyThirteenPage, thirteenPageFiles, thirteenRoute} from './thirteen-page.mjs';
import {applyStillLife, stillLifeFiles} from './still-life.mjs';
import {applyStillLifePage, stillLifePageFiles, stillLifeRoute} from './still-life-page.mjs';
import {applyAppleMusic, appleMusicFiles} from './apple-music.mjs';
import {applyMome729Video, mome729Files} from './mome729-videos.mjs';
import {applyNineteenPage, nineteenFiles, nineteenRoute} from './nineteen-page.mjs';
import {applyTwlohaPage, twlohaFiles, twlohaRoute} from './twloha-page.mjs';
import {applyButterPage, butterFiles, butterRoute} from './butter-page.mjs';
import {addProjectPager} from './project-pager.mjs';
import {addSiteContact, cvFile} from './site-contact.mjs';
import {applyAmtrak, amtrakFiles, amtrakRoute, amtrakCover} from './amtrak.mjs';
import {removeHostedRuntime, independentDocument} from './independent.mjs';
import {applyCollections} from './collections.mjs';
import {applyHomeProjects} from './home-projects.mjs';
import {applyFluidDesktop} from './fluid-home.mjs';
import {applyAbout} from './about.mjs';
import {applyCollectionIndex} from './collection-index.mjs';
import {applyCubeWorlds, cubeWorldsFiles, cubeWorldsRoute, cubeWorldsSource} from './cube-worlds.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'dist');
const routes = JSON.parse(readFileSync(resolve(root, 'pages.json'), 'utf8'));
const runtime = readFileSync(resolve(root, 'assets/independent.js'), 'utf8');
const responsiveCss = readFileSync(resolve(root, 'assets/responsive.css'), 'utf8');
const responsiveJs = readFileSync(resolve(root, 'assets/responsive.js'), 'utf8');
const deviceLayout = readFileSync(resolve(root, 'assets/device-layout.js'), 'utf8');
const desktopHeaderCss = readFileSync(resolve(root, 'assets/desktop-header.css'), 'utf8');
const projectHoverCss = readFileSync(resolve(root, 'assets/project-hover.css'), 'utf8');
const fluidHomeCss = readFileSync(resolve(root, 'assets/fluid-home.css'), 'utf8');
const fluidDesktopCss = readFileSync(resolve(root, 'assets/fluid-desktop.css'), 'utf8');
const desktopLayouts = JSON.parse(readFileSync(resolve(root, 'assets/desktop-layouts.json'), 'utf8'));
const projectPageCss = readFileSync(resolve(root, 'assets/project-page.css'), 'utf8');
const seoScript = readFileSync(resolve(root, 'assets/seo.js'), 'utf8');
const fingerprint = content => createHash('sha256').update(content).digest('hex').slice(0, 12);
const amtrakAssets = Object.fromEntries(amtrakFiles.map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/amtrak', file));
  return [file, {content, path: `assets/amtrak/${file.slice(0, -4).replaceAll(' ', '-')}.${fingerprint(content)}${file.slice(-4)}`}];
}));
const amtrakPaths = Object.fromEntries(Object.entries(amtrakAssets).map(([file, asset]) => [file, asset.path]));
// These older Wix routes were captured with the Amtrak body under other project titles.
const projectAliases = new Map([
  ['portfolio-collections/motion-media-design/apple-music', 'apple-music'],
  ['portfolio-collections/motion-media-design/project-title-2', '1984'],
  ['portfolio-collections/motion-media-design/project-title-6', 'towriteloveonherarms'],
]);
const mome729Assets = Object.fromEntries(mome729Files.map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/mome729', file));
  return [file, {content, path: `assets/mome729/${file.slice(0, -4)}.${fingerprint(content)}${file.slice(-4)}`}];
}));
const mome729Paths = Object.fromEntries(Object.entries(mome729Assets).map(([file, asset]) => [file, asset.path]));
const nineteenAssets = Object.fromEntries(nineteenFiles.map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/1984', file));
  return [file, {content, path: `assets/1984/${file.slice(0, -4).replaceAll('/', '-')}.${fingerprint(content)}${file.slice(-4)}`}];
}));
const butterAssets = Object.fromEntries(butterFiles.map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/butter', file));
  return [file, {content, path: `assets/butter/${file.slice(0, -4)}.${fingerprint(content)}${file.slice(-4)}`}];
}));
const butterPaths = Object.fromEntries(Object.entries(butterAssets).map(([file, asset]) => [file, asset.path]));
const twlohaAssets = Object.fromEntries(twlohaFiles.map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/twloha', file));
  return [file, {content, path: `assets/twloha/${file.slice(0, -4)}.${fingerprint(content)}${file.slice(-4)}`}];
}));
const twlohaPaths = Object.fromEntries(Object.entries(twlohaAssets).map(([file, asset]) => [file, asset.path]));
const nineteenPaths = Object.fromEntries(Object.entries(nineteenAssets).map(([file, asset]) => [file, asset.path]));
const appleMusicAssets = Object.fromEntries(appleMusicFiles.map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/apple-music', file));
  return [file, {content, path: `assets/apple-music/${file.slice(0, -4)}.${fingerprint(content)}${file.slice(-4)}`}];
}));
const stillLifeAssets = Object.fromEntries([...new Set([...stillLifeFiles, ...stillLifePageFiles])].map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/still-life', file));
  return [file, {content, path: `assets/still-life/${file.slice(0, -4)}.${fingerprint(content)}${file.slice(-4)}`}];
}));
const nothingAssets = Object.fromEntries(nothingFiles.map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/nothing', file));
  const extension = file.slice(file.lastIndexOf('.'));
  return [file, {content, path: `assets/nothing/${file.slice(0, -extension.length)}.${fingerprint(content)}${extension}`}];
}));
const nothingPaths = Object.fromEntries(Object.entries(nothingAssets).map(([file, asset]) => [file, asset.path]));
const roomAssets = Object.fromEntries(roomFiles.map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/room-design', file));
  return [file, {content, path: `assets/room-design/${file.slice(0, -4)}.${fingerprint(content)}${file.slice(-4)}`}];
}));
const thirteenAssets = Object.fromEntries([...new Set([...thirteenFiles, ...thirteenPageFiles])].map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/13-reasons-why', file));
  return [file, {content, path: `assets/13-reasons-why/${file.slice(0, -4)}.${fingerprint(content)}${file.slice(-4)}`}];
}));
const stillCoverAssets = Object.fromEntries(['cover.mp4', 'cover-poster.jpg'].map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/still-life', file));
  const extension = file.slice(file.lastIndexOf('.'));
  return [file, {content, path: `assets/still-life/${file.slice(0, -extension.length)}.${fingerprint(content)}${extension}`}];
}));
const cubeAssets = Object.fromEntries(cubeWorldsFiles.map(file => {
  const content = readFileSync(resolve(root, 'assets/projects/cube-worlds', file));
  const extension = file.slice(file.lastIndexOf('.'));
  return [file, {content, path: `assets/cube-worlds/${file.slice(0, -extension.length)}.${fingerprint(content)}${extension}`}];
}));
const cubePaths = Object.fromEntries(Object.entries(cubeAssets).map(([file, asset]) => [file, asset.path]));
// Routes built from another page's captured shell.
const sourceRoutes = new Map([[cubeWorldsRoute, cubeWorldsSource], [stillLifeRoute, 'not'], [thirteenRoute, 'not'], [roomRoute, 'not'], [nineteenRoute, 'not'], [twlohaRoute, 'not'], [butterRoute, 'not']]);
const heroAssets = Object.fromEntries(['hero-loop.mp4', 'hero-poster.webp'].map(file => {
  const content = readFileSync(resolve(root, 'assets/media', file));
  const extension = file.slice(file.lastIndexOf('.'));
  return [file, {content, path: `assets/${file.slice(0, -extension.length)}.${fingerprint(content)}${extension}`}];
}));
const heroVideo = heroAssets['hero-loop.mp4'].path;
const heroPoster = heroAssets['hero-poster.webp'].path;
const heroScript = readFileSync(resolve(root, 'assets/hero.js'), 'utf8')
  .replaceAll('__HERO_POSTER__', heroPoster).replaceAll('__HERO_VIDEO__', heroVideo);

function heroPreload() {
  return `<script>(() => {
    const prefix = location.hostname === 'mingyuniverse.github.io' ? '/mingyu-s-website/' : '/';
    const poster = document.createElement('link');
    poster.rel = 'preload'; poster.as = 'image'; poster.fetchPriority = 'high';
    poster.href = prefix + ${JSON.stringify(heroPoster)};
    document.head.append(poster);
  })();</script>`;
}

function adapt(html, mobile, route) {
  html = removeHostedRuntime(html);
  if (!mobile) html = applyFluidDesktop(html, {referenceWidth: desktopLayouts[route]});
  if (route === 'about') html = applyAbout(html);
  if (route === 'selected-work') html = applyCollectionIndex(html);
  if (route === '') html = applyHomeProjects(html, {mobile, butterCover: {video: butterPaths['cover.mp4'], poster: butterPaths['cover-poster.jpg']}, cubeCover: {video: cubePaths['cover.mp4'], poster: cubePaths['cover-poster.jpg']}, videoCovers: {'comp-mvqvldh5': {video: nothingPaths['cover.mp4'], poster: nothingPaths['cover-poster.jpg'], href: './not'}, 'comp-mtc2wbcb2': {video: stillCoverAssets['cover.mp4'].path, poster: stillCoverAssets['cover-poster.jpg'].path, href: './butter'}, 'comp-mtc4ixz1': {video: thirteenAssets['cover.mp4'].path, poster: thirteenAssets['cover-poster.jpg'].path, href: './13reasons-why'}, 'comp-mtc4xx77': {video: roomAssets['main.mp4'].path, poster: roomAssets['A1_01.jpg'].path, href: './weverse', loopSeconds: 4.2}, 'comp-mtc4al72': {video: twlohaPaths['cover.mp4'], poster: twlohaPaths['cover-poster.jpg'], href: './towriteloveonherarms'}, 'comp-mtc4uugv': {video: nineteenPaths['cover.mp4'], poster: nineteenPaths['cover-poster.jpg'], href: './1984'}, 'comp-mtc3ebrh': {video: amtrakPaths[amtrakCover.video], poster: amtrakPaths[amtrakCover.poster], href: './portfolio-collections/motion-media-design/project-title-4'}}});
  if (route === cubeWorldsRoute) html = applyCubeWorlds(html, cubePaths, projectPageCss);
  html = applyCollections(html, route);
  if (route === butterRoute) html = applyButterPage(html, butterPaths, projectPageCss);
  else if (html.includes('id="comp-mtbucj2u"')) html = applyAmtrak(html, amtrakPaths, projectPageCss);
  if (route === nineteenRoute) html = applyNineteenPage(html, nineteenPaths, mome729Paths['1984.mp4'], projectPageCss);
  else if (route === twlohaRoute) html = applyTwlohaPage(html, twlohaPaths, mome729Paths['twloha.mp4'], projectPageCss);
  else html = applyMome729Video(html, mome729Paths, route);
  if (route === 'apple-music') {
    html = applyAppleMusic(html, Object.fromEntries(Object.entries(appleMusicAssets).map(([file, asset]) => [file, asset.path])));
  }
  if (route === stillLifeRoute) {
    html = applyStillLifePage(html, Object.fromEntries(Object.entries(stillLifeAssets).map(([file, asset]) => [file, asset.path])), projectPageCss);
  } else if (route === 'blank') {
    html = applyStillLife(html, Object.fromEntries(Object.entries(stillLifeAssets).map(([file, asset]) => [file, asset.path])));
  }
  if (route === 'not') {
    html = applyNothingPage(html, nothingPaths, projectPageCss);
  }
  if (route === 'weverse') {
    html = applyRoomDesign(html, Object.fromEntries(Object.entries(roomAssets).map(([file, asset]) => [file, asset.path])), projectPageCss);
  }
  if (route === '13reasons-why') {
    html = applyThirteenPage(html, Object.fromEntries(Object.entries(thirteenAssets).map(([file, asset]) => [file, asset.path])), projectPageCss);
  }
  html = addProjectPager(html, route);
  html = addSiteContact(html, route);
  if (html.includes('id="comp-mh5d44jq"')) {
    html = applyBiography(html).replace(/<\/head>/i, `<script>${biographyScript}</script></head>`);
  }
  const hasHero = html.includes('id="img_comp-mh5b5hv8"');
  if (hasHero) {
    html = html.replace(/<wow-image\b[^>]*id="img_comp-mh5b5hv8"[^>]*>[\s\S]*?<\/wow-image>/i, element => {
      return element.replace(/(<img\b[^>]*\bsrc=")[^"]*"/, `$1${heroPoster}" fetchpriority="high" loading="eager"`);
    });
    html = html.replace(/<\/head>/i, `${heroPreload()}</head>`);
  }
  html = html.replace(/<head([^>]*)>/i, `$&\n<script>${runtime}</script><script>${heroScript}</script><style>
    #img_comp-mh5b5hv8 > img { visibility: hidden !important; }
    .portfolio-hero-media { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
    .portfolio-hero-media video { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 50%; opacity: 1; }
  </style>`);
  if (mobile) {
    html = html.replace(/<html\b/i, '<html class="portfolio-responsive"');
    html = html.replace(/(<meta\b[^>]*name="viewport"[^>]*content=")[^"]*/i, '$1width=device-width, initial-scale=1');
    html = html.replace(/<\/head>/i, `<style id="portfolio-responsive-layout">${responsiveCss}</style><script>${responsiveJs}</script></head>`);
  } else {
    html = html.replace(/<html\b/i, '<html class="portfolio-desktop"');
    html = html.replace(/<\/head>/i, `<style id="portfolio-desktop-header">${desktopHeaderCss}</style></head>`);
  }
  html = applySeo(html, route);
  html = html.replace(/<\/head>/i, `<style id="portfolio-fluid-desktop">${!mobile ? `html.portfolio-desktop { --portfolio-design-unit: calc(100vw / ${desktopLayouts[route]}); }` : ''}${fluidDesktopCss}</style></head>`);
  if (route === '' && !mobile) html = html.replace(/<\/head>/i, `<style id="portfolio-fluid-home">${fluidHomeCss}</style></head>`);
  return independentDocument(html.replace(/<\/head>/i, `<style id="portfolio-project-hover">${projectHoverCss}</style><script>${seoScript}</script></head>`), route);
}

// Share preview image for each project page (and the home page).
function shareImageFor(route) {
  const images = {
    '': cubePaths['cover-poster.jpg'],
    [cubeWorldsRoute]: cubePaths['cover-poster.jpg'],
    not: nothingPaths['cover-poster.jpg'],
    butter: stillCoverAssets['cover-poster.jpg'].path,
    '13reasons-why': thirteenAssets['cover-poster.jpg'].path,
    'portfolio-collections/motion-media-design/project-title-4': amtrakPaths[amtrakCover.poster],
    weverse: roomAssets['A1_01.jpg'].path,
    [nineteenRoute]: nineteenPaths['cover-poster.jpg'],
    [twlohaRoute]: twlohaPaths['cover-poster.jpg'],
    [butterRoute]: butterPaths['cover-poster.jpg'],
  };
  const path = images[route];
  return path ? `<meta property="og:image" content="${siteOrigin}/${path}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${siteOrigin}/${path}">` : '';
}

function entry(html, route, desktopVersion, responsiveVersion) {
  const alias = projectAliases.get(route);
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || 'Mingyu Du Portfolio';
  const description = html.match(/<meta\b[^>]*name="description"[^>]*>/i)?.[0] || '';
  const canonical = 'https://mingyuniverse.com/' + (route ? encodeURI(route) + '/' : '');
  const verification = html.match(/<meta\b[^>]*name="google-site-verification"[^>]*>/i)?.[0] || '';
  const structuredData = route ? '' : html.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi)?.join('') || '';
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>${description}${verification}${structuredData}<meta property="og:site_name" content="Mingyuniverse"><meta property="og:title" content="${title}">${shareImageFor(route)}<link rel="canonical" href="${canonical}">${route === '' ? heroPreload() : ''}
<style>html,body{margin:0;background:#fff;color:#211d38}#page-loading{min-height:100svh;display:grid;place-content:center;text-align:center;font:16px/1.5 system-ui,sans-serif}#page-loading p{margin:8px}#page-loading button{font:inherit;padding:10px 18px}</style>
<script>
${deviceLayout}
(() => {
  ${alias ? `location.replace(new URL('../../../${alias}/', location.href)); return;` : ''}
  const desktop = !portfolioUsesCompactLayout();
  const view = desktop ? 'view-desktop.html?v=${desktopVersion}' : 'view-mobile.html?v=${responsiveVersion}';
  fetch(new URL(view, location.href), {credentials:'same-origin'})
    .then(response => { if (!response.ok) throw new Error('Page unavailable'); return response.text(); })
    .then(html => { document.open(); document.write(html); document.close(); })
    .catch(() => { const status=document.getElementById('page-loading'); if(status) status.innerHTML='<p>Unable to load the portfolio.</p><p><button onclick="location.reload()">Try again</button></p>'; });
})();
</script></head><body><div id="page-loading" role="status"><p>Mingyu Du</p><p>Loading portfolio…</p></div><noscript><a href="view-desktop.html">View portfolio</a></noscript></body></html>`;
}

rmSync(out, {recursive: true, force: true});
mkdirSync(out, {recursive: true});
mkdirSync(resolve(out, 'assets'), {recursive: true});
if (existsSync(resolve(root, 'assets/localized'))) cpSync(resolve(root, 'assets/localized'), resolve(out, 'assets/localized'), {recursive:true});
mkdirSync(resolve(out, 'assets/cube-worlds'), {recursive: true});
for (const asset of Object.values(cubeAssets)) writeFileSync(resolve(out, asset.path), asset.content);
for (const asset of Object.values(heroAssets)) writeFileSync(resolve(out, asset.path), asset.content);
mkdirSync(resolve(out, 'assets/nothing'), {recursive: true});
for (const asset of Object.values(nothingAssets)) writeFileSync(resolve(out, asset.path), asset.content);
mkdirSync(resolve(out, 'assets/room-design'), {recursive: true});
for (const asset of Object.values(roomAssets)) writeFileSync(resolve(out, asset.path), asset.content);
mkdirSync(resolve(out, 'assets/13-reasons-why'), {recursive: true});
for (const asset of Object.values(thirteenAssets)) writeFileSync(resolve(out, asset.path), asset.content);
mkdirSync(resolve(out, 'assets/still-life'), {recursive: true});
for (const asset of Object.values(stillLifeAssets)) writeFileSync(resolve(out, asset.path), asset.content);
for (const asset of Object.values(stillCoverAssets)) writeFileSync(resolve(out, asset.path), asset.content);
mkdirSync(resolve(out, 'assets/apple-music'), {recursive: true});
for (const asset of Object.values(appleMusicAssets)) writeFileSync(resolve(out, asset.path), asset.content);
mkdirSync(resolve(out, 'assets/butter'), {recursive: true});
for (const asset of Object.values(butterAssets)) writeFileSync(resolve(out, asset.path), asset.content);
mkdirSync(resolve(out, 'assets/twloha'), {recursive: true});
for (const asset of Object.values(twlohaAssets)) writeFileSync(resolve(out, asset.path), asset.content);
mkdirSync(resolve(out, 'assets/1984'), {recursive: true});
for (const asset of Object.values(nineteenAssets)) writeFileSync(resolve(out, asset.path), asset.content);
mkdirSync(resolve(out, 'assets/mome729'), {recursive: true});
for (const asset of Object.values(mome729Assets)) writeFileSync(resolve(out, asset.path), asset.content);
for (const asset of Object.values(amtrakAssets)) {
  mkdirSync(dirname(resolve(out, asset.path)), {recursive: true});
  writeFileSync(resolve(out, asset.path), asset.content);
}
for (const route of routes) {
  const source = sourceRoutes.get(route) ?? route;
  const desktop = readFileSync(resolve(root, 'pages', source, 'index.html'), 'utf8');
  const mobile = readFileSync(resolve(root, 'pages-mobile', source, 'index.html'), 'utf8');
  const directory = resolve(out, route);
  mkdirSync(directory, {recursive: true});
  const desktopDocument = adapt(desktop, false, route);
  const responsiveDocument = adapt(mobile, true, route);
  writeFileSync(resolve(directory, 'view-desktop.html'), desktopDocument);
  writeFileSync(resolve(directory, 'view-mobile.html'), responsiveDocument);
  writeFileSync(resolve(directory, 'index.html'), entry(desktopDocument, route, fingerprint(desktopDocument), fingerprint(responsiveDocument)));
}
// Old Wix addresses now point at the rebuilt project pages.
const redirects = new Map([
  ['portfolio-collections/motion-media-design/project-title-2', '1984'],
  ['portfolio-collections/motion-media-design/project-title-6', 'towriteloveonherarms'],
  ['portfolio-collections/motion-media-design', ''],
]);
for (const [from, to] of redirects) {
  const target = '../'.repeat(from.split('/').length) + (to ? `${to}/` : '');
  const page = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Mingyuniverse</title><link rel="canonical" href="${canonicalFor(to)}"><meta http-equiv="refresh" content="0; url=${target}"><script>location.replace(new URL(${JSON.stringify(target)}, location.href));</script></head><body><a href="${target}">Continue</a></body></html>`;
  mkdirSync(resolve(out, from), {recursive: true});
  for (const file of ['index.html', 'view-desktop.html', 'view-mobile.html']) writeFileSync(resolve(out, from, file), page);
}
mkdirSync(resolve(out, 'home'), {recursive: true});
writeFileSync(resolve(out, 'home/index.html'), '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Mingyuniverse</title><script>location.replace(new URL("../", location.href));</script></head><body><a href="../">Home</a></body></html>');
mkdirSync(resolve(out, 'assets/cv'), {recursive: true});
writeFileSync(resolve(out, cvFile), readFileSync(resolve(root, cvFile)));
const atsResumeFile = 'assets/cv/Mingyu_Du_Resume_ATS.pdf';
cpSync(resolve(root, atsResumeFile), resolve(out, atsResumeFile));
writeFileSync(resolve(out, 'CNAME'), 'mingyuniverse.com\n');
writeFileSync(resolve(out, '.nojekyll'), '');
writeFileSync(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`);
const indexedRoutes = routes.filter(route => !['blank', 'fullscreen-page'].includes(route) && !redirects.has(route));
writeFileSync(resolve(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexedRoutes.map(route => `  <url><loc>${canonicalFor(route)}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${routes.length} routes with desktop and phone layouts for GitHub Pages.`);
