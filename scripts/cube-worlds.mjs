// Cube Worlds detail page: the first page built on the shared project template
// (assets/project-page.css). It uses the Nothing page only as a shell for the
// site header and footer; everything inside the content area is native.

import {finishProjectPage} from './project-page.mjs';

export const cubeWorldsRoute = 'cube-worlds';
export const cubeWorldsSource = 'not';
export const cubeWorldsFiles = [
  'hero.mp4', 'hero-poster.jpg', 'film.mp4', 'film-poster.jpg',
  'daytime.mp4', 'nighttime.mp4', 'daytime-poster.jpg', 'nighttime-poster.jpg',
  'projection.mp4', 'projection-poster.jpg',
  'storyboard.jpg', 'sketch.jpg', 'white-model.jpg', 'cover.mp4', 'cover-poster.jpg',
];

export function applyCubeWorlds(html, paths, css) {
  const src = file => `../${paths[file]}`;
  const loop = (file, label, poster) =>
    `<video class="cube-worlds-video" src="${src(file)}"${poster ? ` poster="${src(poster)}"` : ''} muted loop playsinline preload="metadata" data-autoplay aria-label="${label}"></video>`;

  const page = `<article class="pj" aria-labelledby="pj-title">
    <header class="pj-header">
      <h1 class="pj-title" id="pj-title">Cube Worlds<span class="pj-subtitle">Projection Mapping</span></h1>
      <dl class="pj-meta">
        <div><dt>Role</dt><dd>Design · 3D Animation · Projection Mapping</dd></div>
        <div><dt>Tools</dt><dd>Cinema 4D · Redshift · After Effects</dd></div>
        <div><dt>Year</dt><dd>2026</dd></div>
      </dl>
    </header>

    <figure class="pj-hero">${loop('hero.mp4', 'Cube Worlds shown on a building screen', 'hero-poster.jpg')}</figure>

    <section class="pj-section pj-split" aria-labelledby="pj-about">
      <div class="pj-intro">
        <p class="pj-label" id="pj-about">About</p>
        <p class="pj-lede">A playful 3D world, made to be projected onto a physical cube.</p>
        <p class="pj-text">Cube Worlds began as <em>Beyond the Floors</em>, a concept that turns an ordinary elevator ride into a journey through unexpected, surreal spaces. The final piece condenses that journey into one stacked miniature world: soft characters, glass tubes and toy-like architecture that drift from day into night, exploring how space, motion and imagination can reshape a familiar form.</p>
      </div>
      <div class="pj-portrait">
        <video class="cube-worlds-video" src="${src('film.mp4')}" poster="${src('film-poster.jpg')}" playsinline preload="metadata" controls aria-label="Cube Worlds film"></video>
      </div>
      <ul class="pj-specs pj-corner">
        <li><span>Role</span>Personal project</li>
        <li><span>Length</span>0:20</li>
        <li><span>Format</span>1080 × 2160, vertical</li>
      </ul>
    </section>

    <section class="pj-section" aria-labelledby="pj-versions">
      <p class="pj-label">Versions</p>
      <h2 class="pj-h2" id="pj-versions">Day, night and on the cube</h2>
      <div class="pj-row pj-row-tall" style="--pj-cols:3">
        <figure>${loop('daytime.mp4', 'Cube Worlds daytime version', 'daytime-poster.jpg')}<figcaption>Daytime</figcaption></figure>
        <figure>${loop('nighttime.mp4', 'Cube Worlds nighttime version', 'nighttime-poster.jpg')}<figcaption>Nighttime</figcaption></figure>
        <figure>${loop('projection.mp4', 'Cube Worlds projected onto a physical cube in class', 'projection-poster.jpg')}<figcaption>Projected on the cube, in class</figcaption></figure>
      </div>
    </section>

    <section class="pj-section" aria-labelledby="pj-process">
      <p class="pj-label">Process</p>
      <h2 class="pj-h2" id="pj-process">From storyboard to render</h2>
      <figure class="pj-wide"><img src="${src('storyboard.jpg')}" alt="Storyboard sketches for the elevator concept, Beyond the Floors" width="2000" height="712" loading="lazy"><figcaption>Early storyboard: Beyond the Floors</figcaption></figure>
      <div class="pj-row pj-row-tall" style="--pj-cols:3">
        <figure><img src="${src('sketch.jpg')}" alt="Pencil sketch of the Cube Worlds scene" width="764" height="1600" loading="lazy"><figcaption>Sketch</figcaption></figure>
        <figure><img src="${src('white-model.jpg')}" alt="Cube Worlds white model render" width="1080" height="2160" loading="lazy"><figcaption>White model</figcaption></figure>
        <figure><img src="${src('film-poster.jpg')}" alt="Final Cube Worlds render" width="1080" height="2160" loading="lazy"><figcaption>Final render</figcaption></figure>
      </div>
    </section>
  </article>`;

  return finishProjectPage(html, {page, css, title: 'CUBE WORLDS'});
}
