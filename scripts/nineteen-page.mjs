// 1984 title sequence detail page, built on the shared project template (dark).
import {finishProjectPage} from './project-page.mjs';

export const nineteenRoute = '1984';
const frameSizes = [[1920, 1072], [1920, 1072], [1920, 1069], [1920, 1070], [1920, 1074], [1920, 1073], [1870, 1080], [1920, 1052]];
export const nineteenFiles = ['cover.mp4', 'cover-poster.jpg', 'film-poster.jpg', ...frameSizes.map((_, i) => `frames/frame-${i + 1}.jpg`)];

export function applyNineteenPage(html, paths, filmPath, css) {
  const src = file => `../${paths[file]}`;
  const frame = (i, alt) => {
    const [w, h] = frameSizes[i - 1];
    return `<figure><img src="${src(`frames/frame-${i}.jpg`)}" alt="1984 style frame: ${alt}" width="${w}" height="${h}" loading="lazy"></figure>`;
  };
  const alts = [
    'red surveillance screen typing Oceania distribution',
    'grid of monitors with an actor credit',
    'close monitors with an actor credit',
    'cast names scattered across a red scan grid',
    'paper plane with the Written by George Orwell credit',
    'surveillance camera with the producer credit',
    'collage of documents with the director credit',
    'the 1984 title on a red scan grid',
  ];
  const page = `<article class="pj pj-dark" aria-labelledby="pj-title">
    <header class="pj-header">
      <h1 class="pj-title" id="pj-title">1984<span class="pj-subtitle">Title Sequence</span></h1>
      <dl class="pj-meta">
        <div><dt>Role</dt><dd>Title Design · Motion</dd></div>
        <div><dt>Tools</dt><dd>After Effects</dd></div>
        <div><dt>Year</dt><dd>2026</dd></div>
      </dl>
    </header>

    <figure class="pj-hero pj-hero-film"><video class="nineteen-film" src="../${filmPath}" poster="${src('film-poster.jpg')}" playsinline preload="metadata" controls aria-label="1984 title sequence"></video></figure>

    <section class="pj-section pj-story" aria-labelledby="pj-about">
      <h2 class="pj-story-title" id="pj-about">A title sequence based on George Orwell’s 1984, exploring surveillance and control through typography, motion, and a tense visual style.</h2>
      <div class="pj-story-body">
        <p>The novel 1984 creates a vivid and unsettling world through recurring elements such as airplanes, surveillance screens, cameras, and documents.</p>
        <p>I wanted to build my title sequence around these recognizable visual symbols, using them to reflect the atmosphere of constant surveillance and control.</p>
        <p>For the visual style, I chose a bold, highly saturated monochromatic color palette to create a strong sense of tension and unease.</p>
      </div>
    </section>

    <section class="pj-section" aria-labelledby="pj-frames">
      <p class="pj-label" id="pj-frames">Style frames</p>
      <div class="pj-frames">
        <div class="pj-frames-col">${[1, 3, 5, 7].map(i => frame(i, alts[i - 1])).join('')}</div>
        <div class="pj-frames-col">${[2, 4, 6, 8].map(i => frame(i, alts[i - 1])).join('')}</div>
      </div>
    </section>
  </article>`;
  return finishProjectPage(html, {page, title: '1984', css: `${css}
    html, body, #SITE_CONTAINER, #site-root, #masterPage, #PAGES_CONTAINER,
    #SITE_PAGES, #comp-mvqv0848 { background: #080808 !important; }
    .pj-dark { --pj-ink: #fff; --pj-muted: #aaa; color: #fff; }
    .pj-dark .pj-story-body p { color: #e8e8e8; }
    .pj-dark .pj-story-title { font-size: clamp(22px, 2vw, 38px); line-height: 1.25; letter-spacing: -.01em; }
    .pj-dark .pj-meta { border-top: 0; padding-top: 0; }
    #SITE_HEADER, #SITE_FOOTER { background: #080808 !important; }
    #SITE_HEADER :is(a, p, span, div), #SITE_FOOTER :is(a, p, span, div) { color: #fff !important; }
    .pj-frames { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(14px, 1.6vw, 28px); margin-top: clamp(20px, 2vw, 36px); align-items: start; }
    .pj-frames-col { display: flex; flex-direction: column; gap: clamp(14px, 1.6vw, 28px); }
    .pj-frames-col:nth-child(2) { margin-top: clamp(48px, 7vw, 140px); }
    .pj-frames figure { margin: 0; }
    .pj-frames img { display: block; width: 100%; height: auto; }
    @media (max-width: 599px) {
      .pj-frames { grid-template-columns: 1fr; }
      .pj-frames-col:nth-child(2) { margin-top: 0; }
    }
  `});
}
