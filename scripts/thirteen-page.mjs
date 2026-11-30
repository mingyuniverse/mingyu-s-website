// 13 Reasons Why detail page, built on the shared project template.
import {finishProjectPage, mediaHelpers} from './project-page.mjs';

export const thirteenRoute = '13reasons-why';
export const thirteenPageFiles = [
  'title-sequence.mp4', 'film-poster.jpg', 'episode-cards.mp4', 'cards-poster.jpg',
  'social-platform.mp4', 'instagram.jpg', 'brand-system.jpg', 'storyboard.jpg', 'cover.mp4', 'cover-poster.jpg',
];

export function applyThirteenPage(html, paths, css) {
  const {src, loop, film} = mediaHelpers(paths, 'thirteen-reasons-video');
  const page = `<article class="pj pj-thirteen-dark" aria-labelledby="pj-title">
    <header class="pj-header">
      <h1 class="pj-title" id="pj-title">13 Reasons Why<span class="pj-subtitle">Network Branding &amp; Design</span></h1>
      <dl class="pj-meta">
        <div><dt>Category</dt><dd>Motion · Brand Identity</dd></div>
        <div><dt>Year</dt><dd>2026</dd></div>
        <div><dt>Deliverables</dt><dd>Title sequence · Episode cards · Social</dd></div>
      </dl>
    </header>

    <figure class="pj-hero pj-hero-film">${film('title-sequence.mp4', '13 Reasons Why title sequence', 'film-poster.jpg')}</figure>

    <section class="pj-section pj-story" aria-labelledby="pj-about">
      <h2 class="pj-story-title" id="pj-about">A cassette-tape identity that makes 13 Reasons Why feel intimate, tactile and psychologically tense.</h2>
      <div class="pj-story-body">
        <p>13 Reasons Why follows Clay Jensen as he listens to a set of cassette tapes left by Hannah Baker. This redesign builds the series' identity from those tapes, using handwritten marks, worn paper, fragmented close-ups and analog textures to reach a young adult audience through emotional realism, memory and mystery.</p>
        <p>The original branding set a serious teen-drama tone, but the cassette was never expanded into a flexible system, and the title treatment changed between the poster and the title sequence. The new title builds a red play icon into the typography, so every touchpoint reads as one identity. In motion, a moment of blur and refocus suggests distorted memory before the play icon activates the title, like a recorded confession being played back.</p>
        <ul class="pj-facts">
          <li><b>Role:</b> Personal project</li>
          <li><b>Title sequence:</b> 0:15</li>
          <li><b>Format:</b> 1920 × 1080</li>
        </ul>
      </div>
    </section>

    <section class="pj-section" aria-labelledby="pj-cards">
      <p class="pj-label">Episode cards</p>
      <h2 class="pj-h2" id="pj-cards">One tape for every episode</h2>
      <figure class="pj-wide pj-hero-film">${film('episode-cards.mp4', '13 Reasons Why episode cards', 'cards-poster.jpg')}</figure>
    </section>

    <section class="pj-section" aria-labelledby="pj-platforms">
      <p class="pj-label">Platforms</p>
      <h2 class="pj-h2" id="pj-platforms">Netflix and Instagram</h2>
      <div class="pj-stagger">
        <figure>${loop('social-platform.mp4', 'Netflix title page with the new identity')}<figcaption>Netflix title page</figcaption></figure>
        <figure><img src="${src('instagram.jpg')}" alt="Three Instagram post and story mockups with the new title" width="1434" height="824" loading="lazy"><figcaption>Instagram posts and story</figcaption></figure>
      </div>
    </section>

    <section class="pj-section" aria-labelledby="pj-brand">
      <p class="pj-label">Brand system</p>
      <h2 class="pj-h2" id="pj-brand">Logo, typography and color</h2>
      <figure class="pj-wide"><img src="${src('brand-system.jpg')}" alt="Logo in Garamond with a red play icon; Abril Fatface, Adobe Garamond Pro and Fastpen type; five-color palette" width="1920" height="1080" loading="lazy"><figcaption>Garamond logo with a play icon · Abril Fatface, Adobe Garamond Pro and Fastpen · charcoal, gray, beige, off-white and red</figcaption></figure>
    </section>

    <section class="pj-section" aria-labelledby="pj-process">
      <p class="pj-label">Process</p>
      <h2 class="pj-h2" id="pj-process">Initial storyboard to revised direction</h2>
      <figure class="pj-wide"><img src="${src('storyboard.jpg')}" alt="Sketched initial storyboard beside frames from the revised title sequence" width="1920" height="1080" loading="lazy"><figcaption>Left: initial sketched storyboard · Right: revised direction, built from scanned documents, handwritten notes and fragmented memories</figcaption></figure>
    </section>
  </article>`;
  const darkTheme = `${css}
    html, body, #SITE_CONTAINER, #site-root, #masterPage, #PAGES_CONTAINER,
    #SITE_PAGES, #comp-mvqv0848 { background: #080808 !important; }
    .pj-thirteen-dark {
      --pj-ink: #fff;
      --pj-muted: #aaa;
      color: #fff;
    }
    .pj-thirteen-dark .pj-story-body p { color: #e8e8e8; }
    .pj-thirteen-dark .pj-meta { border-color: #333; }
    .pj-thirteen-dark .pj-wide img { border-color: #242424; }
    #SITE_HEADER, #SITE_FOOTER { background: #080808 !important; }
    #SITE_HEADER a, #SITE_HEADER p, #SITE_FOOTER a, #SITE_FOOTER p { color: #fff !important; }
  `;
  return finishProjectPage(html, {page, css: darkTheme, title: '13 REASONS WHY'});
}
