// Backroom (Room Design) detail page, built on the shared project template.
import {finishProjectPage, mediaHelpers} from './project-page.mjs';

export const roomRoute = 'weverse';
export const roomFiles = ['main.mp4', 'main-poster.jpg', 'A1_01.jpg', 'A1_02.jpg', 'A1_03.jpg'];

const ikea = [
  ['e6f2c647ba0f5a1cba51cfce.avif', 'KINNAHULT', 'Floor lamp', 'https://www.ikea.com/us/en/p/kinnahult-floor-lamp-ash-white-20559266/'],
  ['bce9e3c0ac27df204d34a842.avif', 'ÖRTRÄSK', 'Coffee table', 'https://www.ikea.com/us/en/search/?q=ortrask%20coffee%20table'],
  ['ee874f1ff6cc0dbb222525ac.avif', 'STRANDMON', 'Wing chair', 'https://www.ikea.com/us/en/p/-20361897/'],
];

export function applyRoomDesign(html, paths, css) {
  const {src, film} = mediaHelpers(paths, 'room-design-video');
  const shot = (file, alt) => `<figure><img src="${src(file)}" alt="${alt}" width="1920" height="1080" loading="lazy"></figure>`;
  const page = `<article class="pj pj-room" aria-labelledby="pj-title">
    <header class="pj-header">
      <h1 class="pj-title" id="pj-title">Backroom<span class="pj-subtitle">Room Design</span></h1>
      <dl class="pj-meta">
        <div><dt>Role</dt><dd>Personal Project · 3D Modeling &amp; Animation</dd></div>
        <div><dt>Tools</dt><dd>Cinema 4D · Redshift</dd></div>
        <div><dt>Year</dt><dd>2026</dd></div>
      </dl>
    </header>

    <figure class="pj-hero pj-hero-film">${film('main.mp4', 'Backroom animation', 'main-poster.jpg')}</figure>

    <section class="pj-section pj-story" aria-labelledby="pj-about">
      <h2 class="pj-story-title" id="pj-about">An unsettling, windowless interior turned into a dreamy surreal space.</h2>
      <div class="pj-story-body">
        <p>Inspired by the Backrooms, this project transforms an unsettling, windowless interior into a dreamy surreal space. Grass, balloons, glowing stars, and familiar furniture create an atmosphere that feels nostalgic, beautiful, and slightly uncanny.</p>
      </div>
    </section>

    <section class="pj-section pj-room-shots" aria-label="Three camera angles">
      ${shot('A1_01.jpg', 'Wide view of the Backroom with the armchair, TV, balloons and glowing stars')}
      ${shot('A1_02.jpg', 'Low angle across the coffee table toward the stop sign and dark doorway')}
      ${shot('A1_03.jpg', 'Close view of the armchair, TV and coffee table on the grass')}
    </section>

    <section class="pj-section pj-room-ref" aria-labelledby="pj-ref">
      <p class="pj-label">Reference</p>
      <h2 class="pj-h2" id="pj-ref">IKEA furniture</h2>
      <div class="pj-room-ikea">
        ${ikea.map(([file, name, kind, url]) => `<figure><a class="pj-room-ikea-img" href="${url}" target="_blank" rel="noopener"><img src="../assets/localized/${file}" alt="IKEA ${name} ${kind.toLowerCase()}" loading="lazy"></a><figcaption><a href="${url}" target="_blank" rel="noopener"><strong>IKEA ${name}</strong> ${kind}&nbsp;&#8599;</a></figcaption></figure>`).join('\n        ')}
      </div>
      <p class="pj-room-credit">Product images © IKEA, shown as furniture reference.</p>
    </section>
  </article>`;
  return finishProjectPage(html, {page, title: 'Backroom', css: `${css}
    .pj-room-shots { display: flex; flex-direction: column; gap: clamp(20px, 2.6vw, 48px); }
    .pj-room-shots figure { margin: 0; width: 64%; }
    .pj-room-shots figure:nth-child(odd) { align-self: flex-end; }
    .pj-room-shots figure:nth-child(even) { align-self: flex-start; }
    .pj-room-shots img { display: block; width: 100%; height: auto; }
    .pj-room-ikea { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(16px, 2vw, 36px); margin-top: clamp(20px, 2vw, 36px); }
    .pj-room-ikea figure { margin: 0; }
    .pj-room-ikea-img { background: #fff; aspect-ratio: 1; display: grid; place-items: center; padding: 8%; }
    .pj-room-ikea-img img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; }
    .pj-room-ikea figcaption { margin-top: 14px; font-size: clamp(13px, 1vw, 16px); line-height: 1.4; }
    .pj-room-ikea a { color: inherit; text-decoration: none; }
    .pj-room-ikea figcaption a:hover { opacity: .6; }
    .pj-room-credit { margin: 18px 0 0; font-size: 13px; opacity: .55; }
    .pj-room-ikea figcaption strong { font-weight: 600; letter-spacing: .04em; margin-right: 6px; }
    @media (max-width: 699px) {
      .pj-room-shots figure { width: 100%; }
      .pj-room-ikea { grid-template-columns: 1fr 1fr; }
    }
  `});
}
