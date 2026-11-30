// To Write Love on Her Arms PSA detail page, built on the shared project template (dark).
import {finishProjectPage} from './project-page.mjs';

export const twlohaRoute = 'towriteloveonherarms';
export const twlohaFiles = ['cover.mp4', 'cover-poster.jpg', 'film-poster.jpg'];

export function applyTwlohaPage(html, paths, filmPath, css) {
  const src = file => `../${paths[file]}`;
  const page = `<article class="pj pj-dark" aria-labelledby="pj-title">
    <header class="pj-header">
      <h1 class="pj-title" id="pj-title">To Write Love on Her Arms<span class="pj-subtitle">PSA</span></h1>
      <dl class="pj-meta">
        <div><dt>Role</dt><dd>Design · Animation</dd></div>
        <div><dt>Tools</dt><dd>After Effects</dd></div>
        <div><dt>Year</dt><dd>2026</dd></div>
      </dl>
    </header>

    <figure class="pj-hero pj-hero-film"><video class="twloha-film" src="../${filmPath}" poster="${src('film-poster.jpg')}" playsinline preload="metadata" controls aria-label="To Write Love on Her Arms PSA"></video></figure>

    <section class="pj-section pj-story" aria-labelledby="pj-about">
      <h2 class="pj-story-title" id="pj-about">Silence doesn’t always mean they are okay. Start a conversation.</h2>
      <div class="pj-story-body">
        <p>A PSA for To Write Love on Her Arms, a nonprofit dedicated to presenting hope and finding help for people struggling with depression, addiction, self-injury and suicide.</p>
        <p>Soft, glowing circles drift through a dark, quiet space and gather around a simple message, encouraging viewers to reach out to someone who may be struggling in silence. Designed and animated in After Effects.</p>
      </div>
    </section>
  </article>`;
  return finishProjectPage(html, {page, title: 'To Write Love on Her Arms', css: `${css}
    html, body, #SITE_CONTAINER, #site-root, #masterPage, #PAGES_CONTAINER,
    #SITE_PAGES, #comp-mvqv0848 { background: #080808 !important; }
    .pj-dark { --pj-ink: #fff; --pj-muted: #aaa; color: #fff; }
    .pj-dark .pj-meta { border-top: 0; padding-top: 0; }
    .pj-dark .pj-story-body p { color: #e8e8e8; }
    .pj-dark .pj-story-title { font-size: clamp(22px, 2vw, 38px); line-height: 1.25; letter-spacing: -.01em; }
    #SITE_HEADER, #SITE_FOOTER { background: #080808 !important; }
    #SITE_HEADER :is(a, p, span, div), #SITE_FOOTER :is(a, p, span, div) { color: #fff !important; }
  `});
}
