// HOME / NEXT links at the end of every project page, following the home grid order.
const order = [
  ['cube-worlds', 'Cube Worlds'],
  ['not', 'Nothing'],
  ['butter', 'Abstract Objects'],
  ['13reasons-why', '13 Reasons Why'],
  ['portfolio-collections/motion-media-design/project-title-4', 'Amtrak'],
  ['weverse', 'Backroom'],
  ['1984', '1984'],
  ['towriteloveonherarms', 'To Write Love on Her Arms'],
  ['portfolio-collections/motion-media-design/kinetic-typography-butter', 'Butter'],
];

export function addProjectPager(html, route) {
  const index = order.findIndex(([r]) => r === route);
  if (index < 0) return html;
  const prefix = '../'.repeat(route.split('/').length);
  const [nextRoute, nextTitle] = order[(index + 1) % order.length];
  const pager = `<nav class="pj-pager" aria-label="Project navigation">
      <a class="pj-pager-home" href="${prefix}" data-pager-link>&larr;&nbsp; Home</a>
      <a class="pj-pager-next" href="${prefix}${nextRoute}/" data-pager-link><span>Next &nbsp;&rarr;</span><small>${nextTitle}</small></a>
    </nav>`;
  const css = `<style id="pj-pager-style">
    .pj-pager { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; margin-top: clamp(56px, 7vw, 140px); padding: clamp(22px, 2.4vw, 40px) 0 0; border-top: 1px solid currentColor; border-top-color: color-mix(in srgb, currentColor 22%, transparent); color: inherit; }
    .pj:has(.pj-pager) { padding-bottom: clamp(24px, 2.4vw, 44px) !important; }
    .pj-pager + * { margin-bottom: 0; }
    .pj-pager a { color: inherit !important; text-decoration: none; font-size: clamp(15px, 1.15vw, 20px); letter-spacing: .14em; text-transform: uppercase; transition: opacity .2s; }
    .pj-pager a:hover, .pj-pager a:focus-visible { opacity: .55; }
    .pj-pager-next { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; text-align: right; }
    .pj-pager-next small { font-size: clamp(12px, .85vw, 14px); letter-spacing: .08em; text-transform: none; opacity: .6; }
  </style>`;
  if (html.includes('<!--pj-pager-->')) html = html.replace('<!--pj-pager-->', pager);
  else {
    const at = html.lastIndexOf('</article>');
    if (at < 0) return html;
    html = html.slice(0, at) + pager + html.slice(at);
  }
  return html.replace(/<\/head>/i, `${css}</head>`);
}
