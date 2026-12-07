// Christmas 2026 decor: realistic fir wreaths and a garland (photos cut out of their background, img/xmas/),
// fairy lights that twinkle on top of the real bulbs, gentle sway. Below the banner: sprigs at the page edges,
// baubles on threads, a wreath round the footer logo (sprigs and baubles: ~/claude-projects/new-hope-church/xmas/sprigs.py). To remove after the season: this file,
// xmas.css, img/xmas/, the <section class="xmas"> block, the .xwreath in the hero and footer badges,
// the .xsprig / .xbaubles blocks in the sections and the xmas.* keys in i18n.js.
(() => {
  // bulb centres in % of each picture, found in the photos by ~/claude-projects/new-hope-church/xmas/export.py
  /* LIGHTS:start */
  const LIGHTS = {"ring":[[43.3,5.8],[44.8,10.6],[69.9,14.8],[68.8,18.2],[58.1,19.4],[48.5,19.5],[25.1,20.6],[82.5,25.9],[82.4,27.6],[14.2,33.1],[9.2,34.7],[12.2,34.8],[9.5,36.8],[95.9,47.7],[4.0,48.9],[89.5,51.5],[91.0,54.9],[8.7,59.0],[7.6,61.3],[12.0,63.3],[81.9,63.0],[80.5,66.0],[24.2,81.1],[23.0,86.8],[35.7,95.1]],"wreath":[[51.5,11.4],[61.6,12.2],[63.7,14.9],[33.1,15.3],[53.0,16.1],[24.0,17.1],[32.3,18.4],[66.1,20.6],[38.0,22.0],[45.7,25.5],[58.6,25.7],[26.7,27.8],[72.3,29.1],[10.9,37.5],[77.1,39.6],[26.6,42.8],[13.0,45.2],[21.3,45.7],[84.0,49.0],[16.4,58.2],[12.5,58.5],[25.9,64.7],[84.2,64.9],[76.5,69.7],[69.2,75.8],[30.1,77.7],[53.4,89.2]],"garland":[[17.3,34.3],[42.7,39.5],[79.5,47.9],[36.7,45.3],[55.5,44.7],[11.0,45.8],[89.3,46.2],[63.0,46.8],[67.7,50.3],[73.6,51.9],[20.0,53.9],[3.3,56.2],[43.9,59.9],[97.1,67.8],[98.9,70.2],[82.1,74.1]],"sprig-a":[[49.1,32.2],[31.3,44.3],[56.6,52.8],[9.4,55.3]],"sprig-b":[[28.1,46.3],[52.4,48.6],[67.7,52.7],[86.8,54.5]],"sprig-c":[[34.1,40.3],[65.8,38.3],[15.3,44.9],[90.6,62.6],[96.4,65.4],[42.6,69.8]]};
  /* LIGHTS:end */

  // past the date → the element goes away by itself (banner after the service, decor after the season)
  const now = Date.now();
  document.querySelectorAll('[data-until]').forEach(el => { if (now > Date.parse(el.dataset.until)) el.remove(); });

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
