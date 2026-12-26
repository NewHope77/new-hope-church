// Christmas 2026 decor: realistic fir wreaths and a garland (photos cut out of their background, img/xmas/),
// fairy lights that twinkle on top of the real bulbs, gentle sway. Below the banner: sprigs at the page edges,
// baubles on threads, a wreath round the footer logo (sprigs and baubles: ~/claude-projects/new-hope-church/xmas/sprigs.py). To remove after the season: this file,
// xmas.css, img/xmas/, the <section class="xmas"> and <section class="xkids"> blocks, the D/ page (children's party QR), the .xwreath in the hero and footer badges,
// the .xsprig / .xbaubles blocks in the sections and the xmas.* keys in i18n.js.
(() => {
  // bulb centres in % of each picture, found in the photos by ~/claude-projects/new-hope-church/xmas/export.py
  /* LIGHTS:start */
  const LIGHTS = {"ring":[[43.3,5.8],[44.8,10.6],[69.9,14.8],[68.8,18.2],[58.1,19.4],[48.5,19.5],[25.1,20.6],[82.5,25.9],[82.4,27.6],[14.2,33.1],[9.2,34.7],[12.2,34.8],[9.5,36.8],[95.9,47.7],[4.0,48.9],[89.5,51.5],[91.0,54.9],[8.7,59.0],[7.6,61.3],[12.0,63.3],[81.9,63.0],[80.5,66.0],[24.2,81.1],[23.0,86.8],[35.7,95.1]],"wreath":[[51.4,10.8],[60.8,11.5],[62.7,14.0],[34.3,14.4],[52.8,15.1],[25.8,16.1],[33.6,17.3],[64.9,19.4],[38.8,20.6],[46.0,24.0],[58.0,24.1],[28.4,26.1],[70.7,27.3],[13.7,35.2],[75.2,37.2],[28.3,40.2],[15.7,42.4],[23.4,43.0],[81.5,46.0],[18.9,54.7],[15.2,54.9],[27.7,60.8],[81.7,61.0],[74.6,65.5],[67.8,71.2],[31.6,72.9],[53.2,83.8]],"sprig-a":[[49.1,32.2],[31.3,44.3],[56.6,52.8],[9.4,55.3]],"sprig-b":[[28.1,46.3],[52.4,48.6],[67.7,52.7],[86.8,54.5]],"sprig-c":[[34.1,40.3],[65.8,38.3],[15.3,44.9],[90.6,62.6],[96.4,65.4],[42.6,69.8]],"garland-line":[[12.21,44.81],[22.14,52.6],[47.37,38.68],[61.53,43.69],[75.03,49.12],[88.07,46.81],[99.02,45.12]]};
  /* LIGHTS:end */

  // past the date → the element goes away by itself (banner after the service, decor after the season)
  const now = Date.now();
  document.querySelectorAll('[data-until]').forEach(el => { if (now > Date.parse(el.dataset.until)) el.remove(); });
  // not yet its time → away; its time → shown (hidden in CSS until then, so the page never flashes two cards)
  document.querySelectorAll('[data-from]').forEach(el => { if (now < Date.parse(el.dataset.from)) el.remove(); else el.classList.add('is-on'); });
  if (!document.querySelector('.xreg')) document.querySelector('.hero--reg')?.classList.remove('hero--reg'); // no card, no room for it

  // a glow on every bulb, each on its own beat
  document.querySelectorAll('[data-lights]').forEach(el => {
    const pts = LIGHTS[el.dataset.lights] || [];
    el.insertAdjacentHTML('beforeend', pts.map(([x, y], i) => {
      const t = (1.6 + ((i * 37) % 17) / 10).toFixed(2), d = (((i * 53) % 29) / 10).toFixed(2);
      return `<i class="xlt" style="left:${x}%;top:${y}%;--t:${t}s;--d:${d}s"></i>`;
    }).join(''));
  });

  // appear when seen; the endless bits (lights, sway) sleep while off screen
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    e.target.classList.toggle('is-off', !e.isIntersecting);
    if (e.isIntersecting) e.target.classList.add('is-in');
  }), { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.xwreath, .xgarland, .xsprig, .xbauble').forEach(el => io.observe(el));
})();
