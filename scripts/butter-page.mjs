// Butter kinetic typography detail page, built on the shared project template.
import {finishProjectPage} from './project-page.mjs';

export const butterRoute = 'portfolio-collections/motion-media-design/kinetic-typography-butter';
export const butterFiles = ['butter.mp4', 'film-poster.jpg', 'cover.mp4', 'cover-poster.jpg'];

export function applyButterPage(html, paths, css) {
  const prefix = '../'.repeat(butterRoute.split('/').length);
  const src = file => prefix + paths[file];
  const page = `<article class="pj pj-butter" aria-labelledby="pj-title">
    <header class="pj-header">
      <h1 class="pj-title" id="pj-title">Butter<span class="pj-subtitle">Kinetic Typography</span></h1>
      <dl class="pj-meta">
        <div><dt>Role</dt><dd>Kinetic Typography · Animation</dd></div>
        <div><dt>Tools</dt><dd>After Effects</dd></div>
        <div><dt>Year</dt><dd>2026</dd></div>
      </dl>
    </header>

    <section class="pj-butter-split" aria-labelledby="pj-about">
      <figure class="pj-butter-film"><video class="butter-film" src="${src('butter.mp4')}" poster="${src('film-poster.jpg')}" width="1080" height="1080" playsinline preload="metadata" controls aria-label="Butter kinetic typography"></video></figure>
      <div class="pj-butter-text">
        <p class="pj-label">Concept</p>
        <h2 class="pj-story-title" id="pj-about">Bringing the energy, story and funk of BTS’s Butter into type.</h2>
        <div class="pj-story-body">
          <p>I chose BTS’s Butter because their songs are full of energy. I wanted to recreate the narrative within the lyrics and express a funky feeling through kinetic typography.</p>
        </div>
      </div>
    </section>
  </article>`;
  return finishProjectPage(html, {page, title: 'Butter', css: `${css}
    .pj-butter-split { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); column-gap: clamp(28px, 4vw, 80px); align-items: end; margin: clamp(36px, 4vw, 72px) 0 clamp(40px, 6vw, 120px); }
    .pj-butter-film { margin: 0; }
    .pj-butter-film video { display: block; width: 100%; height: auto; aspect-ratio: 1 / 1; }
    .pj-butter-text .pj-label { margin-top: 0; }
    .pj-butter-text .pj-story-body p:last-child { margin-bottom: 0; }
    .pj-butter-text .pj-story-title { font-size: clamp(22px, 2vw, 38px); line-height: 1.25; margin: 0 0 20px; }
    @media (max-width: 899px) { .pj-butter-split { grid-template-columns: 1fr; row-gap: 28px; } }
  `});
}
