import {applyProjectImages} from './project-images.mjs';
import {applyProjectVideos} from './nothing-videos.mjs';
import {replaceElement, elementById} from './markup.mjs';

export const amtrakRoute = 'portfolio-collections/motion-media-design/project-title-4';
const videos = {};
const pageFiles = ['stamp.mp4', 'intro.mp4', 'intro-poster.jpg', 'cover.mp4', 'cover-poster.jpg',
  'photos/thermos.jpg', 'photos/laptop.jpg', 'photos/laptop-lid.jpg', 'photos/notebook.jpg'];
const images = {
  'img_comp-mtc15zzl': 'stamps/truckee.png',
  'img_comp-mtc1eyw0': 'stamps/denver_no bg.png',
  'img_comp-mtc15zzk': 'stamps/chicago.png',
  'img_comp-mtc15zzo1': 'stamps/new orleans.png',
  'img_comp-mtc15zzp': 'stamps/los angeles.png',
  'img_comp-mtc15zzp1': 'stamps/houston.png',
  'img_comp-mtc15zzq': 'stamps/jacksonville_no bg.png',
  'img_comp-mtc15zzo': 'stamps/miami.png',
  'img_comp-mtc15zzn1': 'stamps/orlando.png',
  'img_comp-mtc15zzm': 'stamps/seattle.png',
  'img_comp-mtc15zzm2': 'stamps/salinas.png',
  'img_comp-mtc15zzm1': 'stamps/santa barbara.png',
  'img_comp-mtc15zzn': 'stamps/portland.png',
};
export const amtrakFiles = [...Object.values(videos), ...pageFiles, ...Object.values(images)];
export const amtrakCover = {video: 'cover.mp4', poster: 'cover-poster.jpg'};

// The top of the page uses the shared project template; the stamp section
// below keeps its original background, layout and reveal animation.
function topSection(src) {
  return `<section class="pj-amtrak-top"><article class="pj" aria-labelledby="pj-title">
    <header class="pj-header">
      <h1 class="pj-title" id="pj-title">Amtrak<span class="pj-subtitle">Travel Brand Experience</span></h1>
      <dl class="pj-meta">
        <div><dt>Role</dt><dd>Stamp Design · Intro &amp; Stamp Animation</dd></div>
        <div><dt>Tools</dt><dd>Illustrator · Procreate · After Effects</dd></div>
        <div><dt>Year</dt><dd>2026</dd></div>
        <div><dt>Team</dt><dd>SCADpro × Deloitte × Amtrak</dd></div>
      </dl>
    </header>
    <figure class="pj-hero pj-hero-film"><video class="amtrak-film" src="${src('intro.mp4')}" poster="${src('intro-poster.jpg')}" playsinline preload="metadata" controls aria-label="Amtrak intro animation"></video></figure>
    <section class="pj-section pj-story" aria-labelledby="pj-about">
      <h2 class="pj-story-title" id="pj-about">Collectible destination stamps that turn every stop into a keepsake.</h2>
      <div class="pj-story-body">
        <p>Built around Amtrak in a SCADpro collaboration with Deloitte, this project combines branding, 2D motion and collectible stamp design for leisure travelers. Inspired by travel stamp collections, our team of six developed travel passports and destination stamps so passengers can document their journeys and collect memories along the way. I designed the destination stamps and animated both the intro film and the stamp animation.</p>
        <p>The intro animation sets up the overall travel experience, while each destination stamp captures a stop on routes such as the California Zephyr, Sunset Limited, Silver Meteor and Coast Starlight. With low production costs, the stamps can be offered as complimentary souvenirs, adding a personal touch to the trip.</p>
      </div>
    </section>
  </article></section>`;
}

function bottomSections(src) {
  const photo = (file, alt, w, h) => `<figure><img src="${src('photos/' + file)}" alt="${alt}" width="${w}" height="${h}" loading="lazy"></figure>`;
  return `<section class="pj-amtrak-bottom"><div class="pj">
    <section class="pj-split pj-amtrak-anim" aria-labelledby="pj-anim">
      <div class="pj-intro">
        <p class="pj-label">Stamp animation</p>
        <h2 class="pj-story-title" id="pj-anim">One collection, one strip, ready to loop.</h2>
        <div class="pj-story-body"><p>The stamps pop onto the page one by one, gather into a single strip and roll past behind the Amtrak logo, turning the whole set into a short, loopable brand moment.</p></div>
      </div>
      <div class="pj-landscape"><video class="amtrak-film" src="${src('stamp.mp4')}" poster="${src('cover-poster.jpg')}" autoplay muted loop playsinline preload="auto" aria-label="Amtrak stamp animation"></video></div>
    </section>
    <section class="pj-section" aria-labelledby="pj-photos">
      <p class="pj-label">In use</p>
      <h2 class="pj-h2" id="pj-photos">Stickers on everyday travel gear</h2>
      <div class="pj-masonry">
        <div class="pj-masonry-col">
          ${photo('notebook.jpg', 'Destination stamp stickers on a travel notebook', 680, 964)}
          ${photo('laptop.jpg', 'Destination stamp stickers on a closed laptop', 860, 470)}
        </div>
        <div class="pj-masonry-col">
          ${photo('laptop-lid.jpg', 'Close-up of stamp stickers on a laptop lid', 860, 476)}
          ${photo('thermos.jpg', 'Destination stamp stickers on a steel thermos', 858, 964)}
        </div>
      </div>
    </section>
    <!--pj-pager-->
  </div></section>`;
}

const stampIds = Object.keys(images).map(id => id.replace(/^img_/, ''));

// Stamp wall: tilt toward the cursor on hover, click to open a large view.
function stampLightbox() {
  const sel = stampIds.map(id => `#${id}`).join(',');
  const each = suffix => stampIds.map(id => `#${id}${suffix}`).join(',');
  return `<style id="amtrak-stamps">
    ${each(' .apPOZK')} { cursor: zoom-in; transition: transform .45s cubic-bezier(.2,.8,.2,1), filter .45s ease; will-change: transform; }
    ${each('.is-lifted')} { z-index: 5; }
    ${each('.is-lifted .apPOZK')} { filter: drop-shadow(0 18px 22px rgba(60,40,20,.28)); }
    ${each(':focus-visible')} { outline: 2px solid rgba(0,0,0,.5); outline-offset: 6px; border-radius: 8px; }
    .amtrak-lb { position: fixed; inset: 0; z-index: 3000; display: grid; place-items: center; background: rgba(233,224,208,.92); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); opacity: 0; visibility: hidden; transition: opacity .35s ease, visibility 0s linear .35s; }
    .amtrak-lb.is-open { opacity: 1; visibility: visible; transition: opacity .35s ease; }
    .amtrak-lb figure { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 18px; }
    .amtrak-lb img { width: min(74vmin, 800px); height: auto; filter: drop-shadow(0 30px 40px rgba(60,40,20,.25)); transform: scale(.88) rotate(-3deg); opacity: 0; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .35s ease; }
    .amtrak-lb.is-open img.is-in { transform: scale(1) rotate(0); opacity: 1; }
    .amtrak-lb figcaption { font: 500 13px/1.4 Inter, Helvetica, Arial, sans-serif; letter-spacing: .18em; text-transform: uppercase; color: rgba(0,0,0,.6); }
    .amtrak-lb button { position: absolute; border: 0; background: none; color: #111; cursor: pointer; font: 300 34px/1 Inter, Helvetica, Arial, sans-serif; padding: 14px 18px; opacity: .55; transition: opacity .2s; }
    .amtrak-lb button:hover, .amtrak-lb button:focus-visible { opacity: 1; }
    .amtrak-lb .lb-close { top: 18px; right: 22px; }
    .amtrak-lb .lb-prev { left: 2vw; top: 50%; transform: translateY(-50%); }
    .amtrak-lb .lb-next { right: 2vw; top: 50%; transform: translateY(-50%); }
    .amtrak-lb .lb-count { position: absolute; bottom: 26px; left: 50%; transform: translateX(-50%); margin: 0; font: 400 12px/1 Inter, Helvetica, Arial, sans-serif; letter-spacing: .14em; color: rgba(0,0,0,.45); }
  </style>
  <div class="amtrak-lb" role="dialog" aria-modal="true" aria-label="Stamp viewer" hidden>
    <button class="lb-close" type="button" aria-label="Close">&times;</button>
    <button class="lb-prev" type="button" aria-label="Previous stamp">&larr;</button>
    <figure><img alt=""><figcaption></figcaption></figure>
    <button class="lb-next" type="button" aria-label="Next stamp">&rarr;</button>
    <p class="lb-count"></p>
  </div>
  <script>(() => {
    const stamps = [...document.querySelectorAll(${JSON.stringify(sel)})].filter(el => el.querySelector('img'));
    const lb = document.querySelector('.amtrak-lb');
    if (!stamps.length || !lb) return;
    const big = lb.querySelector('img'), cap = lb.querySelector('figcaption'), count = lb.querySelector('.lb-count');
    const name = img => (img.alt || '').replace(/^.*?[\\u2014-]\\s*/, '').replace(/\\b\\w/g, c => c.toUpperCase());
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    let index = 0, lastFocus = null;
    stamps.forEach((el, i) => {
      const card = el.querySelector('.apPOZK') || el;
      const img = el.querySelector('img');
      el.tabIndex = 0; el.setAttribute('role', 'button');
      el.setAttribute('aria-label', 'Open ' + name(img) + ' stamp');
      if (fine) {
        el.addEventListener('pointerenter', () => { el.classList.add('is-lifted'); });
        el.addEventListener('pointermove', e => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          card.style.transform = 'perspective(700px) rotateY(' + (x * 22).toFixed(2) + 'deg) rotateX(' + (-y * 22).toFixed(2) + 'deg) scale(1.12)';
        });
        el.addEventListener('pointerleave', () => { card.style.transform = ''; el.classList.remove('is-lifted'); });
      }
      el.addEventListener('click', e => { e.preventDefault(); open(i); });
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
    });
    function show(i) {
      index = (i + stamps.length) % stamps.length;
      const img = stamps[index].querySelector('img');
      big.classList.remove('is-in');
      big.onload = () => requestAnimationFrame(() => big.classList.add('is-in'));
      big.src = img.src; big.alt = img.alt;
      if (big.complete) requestAnimationFrame(() => big.classList.add('is-in'));
      cap.textContent = name(img);
      count.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(stamps.length).padStart(2, '0');
    }
    function open(i) {
      lastFocus = document.activeElement; lb.hidden = false; show(i);
      requestAnimationFrame(() => requestAnimationFrame(() => lb.classList.add('is-open')));
      document.documentElement.style.overflow = 'hidden';
      lb.querySelector('.lb-close').focus({preventScroll: true});
    }
    function close() {
      lb.classList.remove('is-open'); big.classList.remove('is-in');
      document.documentElement.style.overflow = '';
      setTimeout(() => { lb.hidden = true; }, 350);
      if (lastFocus) lastFocus.focus({preventScroll: true});
    }
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); show(index - 1); });
    lb.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); show(index + 1); });
    lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') close(); });
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(index - 1);
      else if (e.key === 'ArrowRight') show(index + 1);
    });
    let sx = null;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, {passive: true});
    lb.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1)); sx = null; });
  })();</script>`;
}

const UNIT = ' * var(--portfolio-design-unit))';
// Spread the four stamp columns around the 980-unit centre and open up the rows.
function spreadStampWall(html) {
  if (!html.includes(`[id="comp-mtc15zzm"]{position:relative;margin:calc(17${UNIT} 0px calc(39${UNIT}`)) return html; // desktop layout only
  const k = 1.2, extraRow = 28;
  const widths = {};
  for (const id of [...stampIds, 'comp-mtc1ld1f']) {
    const m = html.match(new RegExp(`#${id}\\{width:calc\\((\\d+)`));
    widths[id] = m ? Number(m[1]) : 258;
  }
  return html.replace(/\[id="(comp-[a-z0-9]+)"\]\{position:relative;margin:([^;]*);left:calc\((-?\d+) \* var\(--portfolio-design-unit\)\)/g, (all, id, margin, left) => {
    if (!(id in widths)) return all;
    const w = id === 'comp-mtc1ld1f' ? 258 : widths[id];
    const cx = Number(left) + w / 2;
    const nl = Math.round(490 + (cx - 490) * k - w / 2);
    let m = margin;
    if (id !== 'comp-mtc1ld1f') {
      m = margin.replace(/^((?:calc\(\d+ \* var\(--portfolio-design-unit\)\)|0px) 0px )calc\((\d+)/, (x, pre, bottom) => `${pre}calc(${Number(bottom) + extraRow}`);
    } else {
      m = margin.replace(/^calc\((\d+)/, (x, t) => `calc(${Number(t) + 40}`);
    }
    return `[id="${id}"]{position:relative;margin:${m};left:calc(${nl} * var(--portfolio-design-unit))`;
  });
}

export function applyAmtrak(html, paths, css = '') {
  const prefix = '../'.repeat(amtrakRoute.split('/').length);
  const src = file => prefix + paths[file];
  html = spreadStampWall(html);
  html = replaceElement(html, 'comp-mtbu4nt1', topSection(src));
  html = replaceElement(html, 'comp-mtbubs8l', '');
  html = replaceElement(html, 'comp-m3zowjrg', '');
  html = replaceElement(html, 'comp-mtc1wfc4', '');
  html = replaceElement(html, 'comp-mtc7z4iu', '');
  // Leftover Wix project pager (Previous / Next) and its Next button.
  for (const id of ['comp-m3znw8s2', 'comp-mtd0hmt9']) {
    if (html.includes(`id="${id}"`)) html = replaceElement(html, id, '');
  }
  html = html.replace(/<\/body>/i, () => `${stampLightbox()}</body>`);
  const stamps = elementById(html, 'comp-mtbu1y42');
  html = html.slice(0, stamps.end) + bottomSections(src) + html.slice(stamps.end);
  html = html.replace(/<\/head>/i, `<style id="portfolio-project-page">${css}
    .pj-amtrak-top { background: rgb(233, 224, 208); width: 100%; }
    .pj-amtrak-top .pj { padding-bottom: clamp(40px, 5vw, 110px); }
    .pj-amtrak-top .pj-meta { border-top-color: rgba(0,0,0,.15); grid-template-columns: repeat(4, minmax(0, 1fr)); }
    @media (max-width: 899px) { .pj-amtrak-top .pj-meta { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .pj-amtrak-bottom { background: rgb(233, 224, 208); width: 100%; grid-row: 99; grid-column: 1 / -1; }
    .pj-amtrak-top { grid-row: 1; grid-column: 1 / -1; }
    .pj-amtrak-bottom .pj { padding-top: clamp(40px, 5vw, 110px); }
    .pj-amtrak-anim { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.1fr); grid-template-rows: auto; column-gap: clamp(28px, 3vw, 56px); align-items: start; }
    .pj-amtrak-anim .pj-intro { grid-column: 1; grid-row: 1; max-width: none; padding-top: 0; }
    .pj-amtrak-anim > .pj-landscape { grid-column: 2; grid-row: 1; }
    .pj-amtrak-anim video { display: block; width: 100%; aspect-ratio: 16 / 9; }
    .pj-amtrak-anim .pj-label { margin-top: 0; }
    .pj-amtrak-anim .pj-story-title { font-size: clamp(22px, 1.75vw, 32px); line-height: 1.25; margin: 0 0 18px; }
    .pj-amtrak-anim .pj-story-body p { font-size: clamp(15px, 1.05vw, 19px); line-height: 1.7; }
    .pj-masonry { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(16px, 1.8vw, 32px); margin-top: clamp(24px, 2.4vw, 44px); align-items: start; }
    .pj-masonry-col { display: flex; flex-direction: column; gap: clamp(16px, 1.8vw, 32px); }
    .pj-masonry-col:nth-child(2) { margin-top: clamp(48px, 6vw, 120px); }
    .pj-masonry figure { margin: 0; }
    .pj-masonry img { display: block; width: 100%; height: auto; }
    @media (max-width: 899px) {
      .pj-amtrak-anim { grid-template-columns: 1fr; row-gap: 24px; }
      .pj-amtrak-anim > .pj-landscape { grid-column: 1; grid-row: 2; }
    }
    @media (max-width: 599px) {
      .pj-masonry { grid-template-columns: 1fr; }
      .pj-masonry-col:nth-child(2) { margin-top: 0; }
    }
  </style></head>`);
  return applyProjectImages(html, paths, images, file => file === 'project-photos.png'
    ? 'Amtrak project photographs' : `Amtrak stamp — ${file.slice(7, -4).replace('_no bg', '')}`, prefix);
}
