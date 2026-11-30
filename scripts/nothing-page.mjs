// Nothing detail page, built on the shared project template.
import {finishProjectPage, mediaHelpers} from './project-page.mjs';

export const nothingFiles = [
  'main.mp4', 'film-poster.jpg', 'clip-1.mp4', 'clip-2.mp4', 'clip-3.mp4',
  'storyboard-early.jpg', 'storyboard-final.jpg', 'bts-viewport.jpg', 'bts-scene.jpg', 'bts-hud.jpg',
  'cover.mp4', 'cover-poster.jpg',
];

export function applyNothingPage(html, paths, css) {
  const {src, loop, film} = mediaHelpers(paths, 'nothing-video');
  const page = `<article class="pj" aria-labelledby="pj-title">
    <header class="pj-header">
      <h1 class="pj-title" id="pj-title">Nothing<span class="pj-subtitle">3D Logo Animation</span></h1>
      <dl class="pj-meta">
        <div><dt>Category</dt><dd>3D Motion · Logo Animation</dd></div>
        <div><dt>Year</dt><dd>2026</dd></div>
        <div><dt>Tools</dt><dd>Cinema 4D · Redshift · After Effects</dd></div>
      </dl>
    </header>

    <figure class="pj-hero pj-hero-film">${film('main.mp4', 'Nothing logo animation', 'film-poster.jpg')}</figure>

    <section class="pj-section pj-story" aria-labelledby="pj-about">
      <h2 class="pj-story-title" id="pj-about">A logo reveal built from dice, clear plastic and one Nothing earbud.</h2>
      <div class="pj-story-body">
        <p>Nothing is a London technology brand known for transparency, monochrome graphics and dot-matrix type. This animation borrows that language: a single die multiplies into a cloud of dice, parts open up to reveal a transparent earbud that separates layer by layer, and everything finally resolves into the dotted NOTHING wordmark.</p>
        <p>The brand's experimental, technical look is different from my usual work, so I used the project to step outside my comfort zone and work with precision, materials and restraint.</p>
        <ul class="pj-facts">
          <li><b>Role:</b> Personal project</li>
          <li><b>Length:</b> 0:12</li>
          <li><b>Format:</b> 1920 × 1080</li>
        </ul>
      </div>
    </section>

    <section class="pj-section" aria-labelledby="pj-breakdown">
      <p class="pj-label">Breakdown</p>
      <h2 class="pj-h2" id="pj-breakdown">Key moments</h2>
      <div class="pj-row pj-row-wide" style="--pj-cols:3">
        <figure>${loop('clip-1.mp4', 'Dice multiplying')}<figcaption>Dice multiply</figcaption></figure>
        <figure>${loop('clip-2.mp4', 'Earbud separating into parts')}<figcaption>Earbud separates</figcaption></figure>
        <figure>${loop('clip-3.mp4', 'Macro view of the earbud')}<figcaption>Macro detail</figcaption></figure>
      </div>
    </section>

    <section class="pj-section" aria-labelledby="pj-process">
      <p class="pj-label">Process</p>
      <h2 class="pj-h2" id="pj-process">Storyboard</h2>
      <div class="pj-row pj-row-wide" style="--pj-cols:2">
        <figure><img src="${src('storyboard-early.jpg')}" alt="Early storyboard: an earcup revealed in layers" width="1920" height="711" loading="lazy"><figcaption>Early storyboard: earcup reveal</figcaption></figure>
        <figure><img src="${src('storyboard-final.jpg')}" alt="Final storyboard: dice multiply, reveal the earbud and form the logo" width="1920" height="700" loading="lazy"><figcaption>Final storyboard: dice to logo</figcaption></figure>
      </div>
    </section>

    <section class="pj-section" aria-labelledby="pj-bts">
      <p class="pj-label">Behind the scenes</p>
      <h2 class="pj-h2" id="pj-bts">Scene, lights and HUD rig</h2>
      <div class="pj-row pj-row-bts">
        <figure style="--ratio:1.598"><img src="${src('bts-viewport.jpg')}" alt="Cinema 4D viewports with the earbuds and camera layout" width="2436" height="1524" loading="lazy"><figcaption>Cinema 4D: cameras and layout</figcaption></figure>
        <figure style="--ratio:.683"><img src="${src('bts-scene.jpg')}" alt="Cinema 4D object manager with cameras, Redshift lights, dynamics and fracture" width="900" height="1318" loading="lazy"><figcaption>Scene: cameras, Redshift lights, dynamics</figcaption></figure>
        <figure style="--ratio:1.26"><img src="${src('bts-hud.jpg')}" alt="After Effects procedural HUD rig with typing and reveal controls" width="1744" height="1384" loading="lazy"><figcaption>After Effects: procedural HUD rig</figcaption></figure>
      </div>
    </section>
  </article>`;
  return finishProjectPage(html, {page, css, title: 'NOTHING'});
}
