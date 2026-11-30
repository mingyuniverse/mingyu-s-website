// Abstract Objects detail page (route "butter"), built on the shared template.
import {finishProjectPage, mediaHelpers} from './project-page.mjs';

export const stillLifeRoute = 'butter';
export const stillLifePageFiles = ['hero.mp4', 'render-01.png', 'render-02.png', 'sketch.png', 'white-model.jpg', 'progress.jpg'];

export function applyStillLifePage(html, paths, css) {
  const {src, loop} = mediaHelpers(paths, 'still-video');
  const img = (file, alt) => `<img src="${src(file)}" alt="${alt}" width="1920" height="1080" loading="lazy">`;
  const page = `<article class="pj" aria-labelledby="pj-title">
    <header class="pj-header">
      <h1 class="pj-title" id="pj-title">Abstract Objects<span class="pj-subtitle">3D Modeling</span></h1>
      <dl class="pj-meta">
        <div><dt>Role</dt><dd>3D Modeling · Look Development</dd></div>
        <div><dt>Tools</dt><dd>Cinema 4D · Redshift</dd></div>
        <div><dt>Year</dt><dd>2026</dd></div>
      </dl>
    </header>

    <figure class="pj-hero">${loop('hero.mp4', 'Abstract Objects: white model, then two material versions', 'render-02.png')}</figure>

    <section class="pj-section pj-story" aria-labelledby="pj-about">
      <h2 class="pj-story-title" id="pj-about">One composition of abstract objects, rendered in two material moods.</h2>
      <div class="pj-story-body">
        <p>A 3D still life of glass, soft and textured forms: a chrome star suspended in a glass drop, a cone, a puffy flower-shaped blob, tubes, rings and patterned panels.</p>
        <p>The scene was built once and finished in two looks, a pastel pink version and a deep night version, to see how material and light alone can change the character of the same arrangement.</p>
        <ul class="pj-facts">
          <li><b>Role:</b> Personal project</li>
          <li><b>Format:</b> Still images, 1920 × 1080</li>
        </ul>
      </div>
    </section>

    <section class="pj-section" aria-labelledby="pj-versions">
      <p class="pj-label">Versions</p>
      <h2 class="pj-h2" id="pj-versions">Pastel and night</h2>
      <div class="pj-stagger">
        <figure>${img('render-01.png', 'Abstract Objects, pastel pink version')}<figcaption>Pastel</figcaption></figure>
        <figure>${img('render-02.png', 'Abstract Objects, night version')}<figcaption>Night</figcaption></figure>
      </div>
    </section>

    <section class="pj-section" aria-labelledby="pj-process">
      <p class="pj-label">Process</p>
      <h2 class="pj-h2" id="pj-process">Sketch, white model, work in progress</h2>
      <div class="pj-stagger pj-stagger-3">
        <figure>${img('sketch.png', 'Concept sketch of the still life')}<figcaption>Sketch</figcaption></figure>
        <figure>${img('white-model.jpg', 'White model render')}<figcaption>White model</figcaption></figure>
        <figure>${img('progress.jpg', 'Work-in-progress render with materials')}<figcaption>Work in progress</figcaption></figure>
      </div>
    </section>
  </article>`;
  return finishProjectPage(html, {page, css, title: 'ABSTRACT OBJECTS'});
}
