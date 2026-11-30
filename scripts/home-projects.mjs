import {escapeHtml} from './seo.mjs';

const sourceProjects = [
  ['comp-mvqvldh5', 'comp-mvqvm027', 'Nothing', '3D Logo Animation'],
  ['comp-mtc3ebrh', 'comp-mtc3fbe0', 'Amtrak', 'Illustration & Motion'],
  ['comp-mtc4ixz1', 'comp-mtc4n5vu', '13 Reasons Why', 'Broadcast Design'],
  ['comp-mtc4xx77', 'comp-mtc51q57', 'Backroom', '3D Modeling'],
  ['comp-mtc2wbcb2', 'comp-mtc3r0oi', 'Abstract Objects', '3D Modeling'],
  ['comp-mtc4al72', 'comp-mtc4eqp4', 'To Write Love on Her Arms', 'PSA'],
  ['comp-mtc46fey', 'comp-mtc41alv', 'Apple Music', '2D Visual Beats'],
  ['comp-mtc4uugv', 'comp-mtc511bg', '1984', 'Title Sequence'],
];

const homeOrder = [
  'cube-worlds',
  'comp-mvqvldh5',
  'comp-mtc2wbcb2',
  'comp-mtc4ixz1',
  'comp-mtc3ebrh',
  'comp-mtc4xx77',
  'comp-mtc4uugv',
  'comp-mtc4al72',
  'butter',
];

export const homeProjects = [
  ['cube-worlds', null, 'Cube Worlds', 'Projection Mapping'],
  ['comp-mvqvldh5', 'comp-mvqvm027', 'Nothing', '3D Logo Animation'],
  ['comp-mtc2wbcb2', 'comp-mtc3r0oi', 'Abstract Objects', '3D Modeling'],
  ['comp-mtc4ixz1', 'comp-mtc4n5vu', '13 Reasons Why', 'Broadcast Design'],
  ['comp-mtc3ebrh', 'comp-mtc3fbe0', 'Amtrak', 'Illustration & Motion'],
  ['comp-mtc4xx77', 'comp-mtc51q57', 'Backroom', '3D Modeling'],
  ['comp-mtc4uugv', 'comp-mtc511bg', '1984', 'Title Sequence'],
  ['comp-mtc4al72', 'comp-mtc4eqp4', 'To Write Love on Her Arms', 'PSA'],
  ['butter', null, 'Butter', 'Kinetic Typography'],
];

// Return the complete <div id="..."> element (including nested divs) or ''.
function extractDiv(html, id) {
  const start = html.indexOf(`<div id="${id}"`);
  if (start < 0) return '';
  const tags = /<\/?div\b[^>]*>/gi;
  tags.lastIndex = html.indexOf('>', start) + 1;
  let depth = 1;
  let match;
  while ((match = tags.exec(html))) {
    depth += match[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return html.slice(start, match.index + match[0].length);
  }
  return '';
}

function replaceDivContents(html, marker, content) {
  const markerIndex = html.indexOf(marker);
  if (markerIndex < 0) throw new Error('Missing home project grid');
  const openEnd = html.indexOf('>', markerIndex) + 1;
  const tags = /<\/?div\b[^>]*>/gi;
  tags.lastIndex = openEnd;
  let depth = 1;
  let match;
  while ((match = tags.exec(html))) {
    depth += match[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return html.slice(0, openEnd) + content + html.slice(match.index);
  }
  throw new Error('Unclosed home project grid');
}

// Covers are not ready yet: render an empty frame with the same size as the others.
function placeholderCard(className, title, medium, href) {
  const cover = href
    ? `<a class="portfolio-cover-placeholder" href="${href}" aria-label="${escapeHtml(title)}" data-project-cover></a>`
    : `<div class="portfolio-cover-placeholder" role="img" aria-label="${escapeHtml(title)} (cover coming soon)" data-project-cover></div>`;
  return `<article class="portfolio-project-card portfolio-custom-card ${className}">
    ${cover}
    <p class="portfolio-project-name">${escapeHtml(title)}</p>
    <p class="portfolio-project-medium">${escapeHtml(medium)}</p>
  </article>`;
}

// Animated covers stay on their first frame and play a 5-second loop on hover.
function videoCoverCard(className, title, medium, href, video, poster, loopSeconds = null) {
  const loopData = Number.isFinite(loopSeconds) ? ` data-loop-seconds="${loopSeconds}"` : '';
  return `<article class="portfolio-project-card portfolio-custom-card ${className}">
    <a href="${href}" aria-label="${escapeHtml(title)}" data-project-cover data-hover-video${loopData}>
      <video class="portfolio-cover-video" src="${video}" poster="${poster}" muted loop playsinline preload="metadata" aria-hidden="true"></video>
      <img class="portfolio-cover-still" src="${poster}" alt="" aria-hidden="true">
      <span class="portfolio-project-title" aria-hidden="true">${escapeHtml(title)}</span>
    </a>
    <p class="portfolio-project-name">${escapeHtml(title)}</p>
    <p class="portfolio-project-medium">${escapeHtml(medium)}</p>
  </article>`;
}

function cubeWorldsCard(cover) {
  return videoCoverCard('cube-worlds-card', 'Cube Worlds', 'Projection Mapping', './cube-worlds', cover.video, cover.poster);
}

function butterCard(cover) {
  const href = './portfolio-collections/motion-media-design/kinetic-typography-butter';
  return cover
    ? videoCoverCard('butter-card', 'Butter', 'Kinetic Typography', href, cover.video, cover.poster)
    : placeholderCard('butter-card', 'Butter', 'Kinetic Typography', href);
}

const hoverVideoScript = `<script>(() => {
  const start = link => { const v = link.querySelector('video'); if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) return; v.currentTime = 0; v.play().then(() => link.classList.add('is-playing')).catch(() => {}); };
  const stop = link => { const v = link.querySelector('video'); link.classList.remove('is-playing'); if (!v) return; v.pause(); v.currentTime = 0; };
  const bind = () => document.querySelectorAll('[data-hover-video]').forEach(link => {
    if (link.dataset.hoverBound) return; link.dataset.hoverBound = '1';
    const v = link.querySelector('video');
    const limit = Number(link.dataset.loopSeconds);
    if (v && Number.isFinite(limit) && limit > 0) v.addEventListener('timeupdate', () => {
      if (v.currentTime >= limit) { v.currentTime = 0; if (!v.paused) v.play().catch(() => {}); }
    });
    link.addEventListener('mouseenter', () => start(link));
    link.addEventListener('mouseleave', () => stop(link));
    link.addEventListener('focus', () => start(link));
    link.addEventListener('blur', () => stop(link));
  });
  // Touch screens have no hover: play the cover that sits in the middle of the screen.
  const touch = () => {
    if (!matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => entries.forEach(({target, isIntersecting}) => isIntersecting ? start(target) : stop(target)), {rootMargin: '-30% 0px -30% 0px', threshold: 0.01});
    document.querySelectorAll('[data-hover-video]').forEach(link => io.observe(link));
  };
  const init = () => { bind(); touch(); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();</script>`;

export function applyHomeProjects(html, {mobile = false, cubeCover, butterCover, videoCovers = {}} = {}) {
  const cards = new Map();
  for (const [imageId, captionId, title, medium] of sourceProjects) {
    const caption = new RegExp(`<div\\b[^>]*\\bid="${captionId}"[^>]*>[\\s\\S]*?<\\/div>`);
    if (!caption.test(html)) throw new Error(`Missing home caption: ${captionId}`);
    html = html.replace(caption, '');

    const image = new RegExp(`(<div\\b[^>]*\\bid="${imageId}"[^>]*>)([\\s\\S]*?)(<\\/div>)`);
    const match = html.match(image);
    if (!match) throw new Error(`Missing home cover: ${imageId}`);
    const [, originalOpen, originalBody, close] = match;
    const img = originalBody.match(/<img\b[^>]*>/)?.[0];
    const width = img?.match(/\bwidth="(\d+)"/)?.[1];
    const height = img?.match(/\bheight="(\d+)"/)?.[1];
    if (!width || !height) throw new Error(`Missing image dimensions: ${imageId}`);

    let open = originalOpen.replace(/class="([^"]*)"/, 'class="$1 portfolio-project-card"');
    open = /style="/.test(open)
      ? open.replace(/style="([^"]*)"/, `style="$1;--portfolio-cover-ratio:${width}/${height}"`)
      : open.replace(/>$/, ` style="--portfolio-cover-ratio:${width}/${height}">`);
    let body = originalBody.replace(/<img\b[^>]*>/i, tag => tag
      .replace(/\bsrcset="([^"]*)"/i, (_, sources) => `srcset="${sources.replace(/(\S+)\s+([\d.]+)x(?=,|$)/g, (_, url, density) => `${url} ${Math.round(Number(width) * Number(density))}w`)}"`)
      .replace(/\bsizes="[^"]*"/i, `sizes="${mobile ? 'calc(100vw - 40px)' : '30vw'}"`));
    body = body.replace(/<a\b([^>]*)>/, (tag, attrs) => `<a${attrs} aria-label="${escapeHtml(title)}" data-project-cover>`)
      .replace('</a>', `<span class="portfolio-project-title" aria-hidden="true">${escapeHtml(title)}</span></a>`);
    cards.set(imageId, open + body
      + `<p class="portfolio-project-name">${escapeHtml(title)}</p>`
      + `<p class="portfolio-project-medium">${escapeHtml(medium)}</p>` + close);
    html = html.replace(image, '');
  }

  for (const [id, cover] of Object.entries(videoCovers)) {
    const [, , title, medium] = sourceProjects.find(([imageId]) => imageId === id);
    cards.set(id, videoCoverCard(`${id}-card`, title, medium, cover.href, cover.video, cover.poster, cover.loopSeconds));
  }
  cards.set('cube-worlds', cubeCover ? cubeWorldsCard(cubeCover) : placeholderCard('cube-worlds-card', 'Cube Worlds', 'Projection Mapping'));
  cards.set('butter', butterCard(butterCover));
  const projects = homeOrder.map(id => cards.get(id)).join('');
  // Keep the section labels and the Instagram button from the original section.
  const heading = ['comp-mtc2wbc61', 'comp-mtc2wbc71'].map(id => extractDiv(html, id)).join('');
  const instagram = ''; // Instagram button removed from the home page.
  return replaceDivContents(
    html,
    'data-mesh-id="comp-mtc2wbc3inlineContent-gridContainer"',
    hoverVideoScript + `<div class="portfolio-home-heading">${heading}</div>`
      + `<div class="portfolio-home-grid">${projects}</div>`
      + (instagram ? `<div class="portfolio-home-after">${instagram}</div>` : ''),
  );
}
