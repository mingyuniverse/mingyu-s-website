// Shared helpers for native project pages built on assets/project-page.css.
// A page reuses a captured Wix page only as its shell (site header and footer)
// and replaces everything inside the content grid.

export function replaceGridContents(html, meshId, content) {
  const marker = `data-mesh-id="${meshId}"`;
  const markerIndex = html.indexOf(marker);
  if (markerIndex < 0) throw new Error(`Missing grid: ${meshId}`);
  const openEnd = html.indexOf('>', markerIndex) + 1;
  const tags = /<\/?div\b[^>]*>/gi;
  tags.lastIndex = openEnd;
  let depth = 1;
  let match;
  while ((match = tags.exec(html))) {
    depth += match[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return html.slice(0, openEnd) + content + html.slice(match.index);
  }
  throw new Error(`Unclosed grid: ${meshId}`);
}

// The Nothing page shell: its content section and grid.
export const shellSection = 'comp-mvqv0848';

export function finishProjectPage(html, {page, css, title}) {
  html = replaceGridContents(html, `${shellSection}inlineContent-gridContainer`, page);
  const fullTitle = `${title} | Mingyuniverse`;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${fullTitle}</title>`)
    .replace(/(<meta\b[^>]*(?:property|name)="(?:og:title|twitter:title)"[^>]*content=")[^"]*/gi, `$1${fullTitle}`);
  return html.replace(/<\/head>/i, `<style id="portfolio-project-page">${css}
    [data-mesh-id="${shellSection}inlineContent-gridContainer"] { display:block !important; height:auto !important; min-height:0 !important; }
    #${shellSection}, [data-mesh-id="${shellSection}inlineContent"] { height:auto !important; min-height:0 !important; }
  </style><script>
  (() => {
    // Looping media plays only while on screen.
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const watch = () => {
      const io = new IntersectionObserver(entries => {
        for (const {target, isIntersecting} of entries) {
          if (isIntersecting && !reduce.matches) target.play().catch(() => {});
          else target.pause();
        }
      }, {threshold: .25});
      document.querySelectorAll('.pj video[data-autoplay]').forEach(video => io.observe(video));
    };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', watch) : watch();
  })();
  </script></head>`);
}

// Helpers for markup inside a page. `src` maps a source file name to its
// fingerprinted path relative to the page.
export function mediaHelpers(paths, className) {
  const src = file => `../${paths[file]}`;
  const loop = (file, label, poster) =>
    `<video class="${className}" src="${src(file)}"${poster ? ` poster="${src(poster)}"` : ''} muted loop playsinline preload="metadata" data-autoplay aria-label="${label}"></video>`;
  const film = (file, label, poster) =>
    `<video class="${className}" src="${src(file)}"${poster ? ` poster="${src(poster)}"` : ''} playsinline preload="metadata" controls aria-label="${label}"></video>`;
  return {src, loop, film};
}
