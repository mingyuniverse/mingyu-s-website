// Contact strip (email, LinkedIn, CV) at the bottom of every page, above the footer.
export const cvFile = 'assets/cv/Mingyu_Du_Resume_2026.pdf';

export function addSiteContact(html, route) {
  if (['blank', 'fullscreen-page'].includes(route) || !html.includes('</main>')) return html;
  const prefix = route ? '../'.repeat(route.split('/').length) : './';
  const block = `<section class="site-contact" aria-label="Contact">
    <div class="site-contact-inner">
      <p class="site-contact-label">Get in touch</p>
      <a class="site-contact-email" href="mailto:dumingyu17@gmail.com">dumingyu17@gmail.com</a>
      <ul class="site-contact-links">
        <li><a href="https://www.linkedin.com/in/mingyu-du-488b1a390" target="_blank" rel="noopener">LinkedIn&nbsp;&#8599;</a></li>
        <li><a href="${prefix}${cvFile}" target="_blank" rel="noopener">CV&nbsp;&#8599;</a></li>
      </ul>
    </div>
  </section>`;
  const css = `<style id="site-contact-style">
    .site-contact { width: 100%; color: inherit; position: relative; z-index: 1; }
    .site-contact-inner { width: min(92vw, 1800px); margin: 0 auto; padding: clamp(28px, 3vw, 56px) 0 clamp(24px, 2.4vw, 40px); display: grid; grid-template-columns: auto 1fr auto; align-items: baseline; gap: 12px clamp(20px, 3vw, 56px); border-top: 1px solid color-mix(in srgb, currentColor 22%, transparent); font-family: Inter, Helvetica, Arial, sans-serif; }
    .site-contact-label { margin: 0; font-size: 12px; letter-spacing: .16em; text-transform: uppercase; opacity: .6; }
    .site-contact-email { color: inherit !important; text-decoration: none; font-size: clamp(13px, 1vw, 16px); letter-spacing: .04em; }
    .site-contact-links { display: flex; gap: clamp(18px, 2vw, 36px); margin: 0; padding: 0; list-style: none; }
    .site-contact a { color: inherit !important; text-decoration: none; transition: opacity .2s; }
    .site-contact-links a { font-size: clamp(13px, 1vw, 16px); letter-spacing: .14em; text-transform: uppercase; }
    .site-contact a:hover, .site-contact a:focus-visible { opacity: .55; }
    .site-contact-dark { background: #080808; color: #fff; }
    .site-contact:not(.site-contact-dark) { color: #111; }
    @media (max-width: 699px) { .site-contact-inner { grid-template-columns: 1fr; } }
  </style>`;
  const dark = /pj-dark|pj-thirteen-dark/.test(html);
  const blockOut = dark ? block.replace('class="site-contact"', 'class="site-contact site-contact-dark"') : block;
  return html.replace(/<\/main>(?![\s\S]*<\/main>)/, `${blockOut}</main>`).replace(/<\/head>/i, `${css}</head>`);
}
