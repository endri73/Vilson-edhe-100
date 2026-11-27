/* ══════════════════════════════════════════════════════
   ambient.js — yjet dhe flamuri SVG me shkronja
   ══════════════════════════════════════════════════════ */

const Ambient = (() => {

  function buildStars(count = 90) {
    const wrap = document.getElementById('stars');
    if (!wrap) return;

    for (let i = 0; i < count; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      const size = 1 + Math.random() * 2.2;
      star.style.width = star.style.height = size + 'px';
      star.style.animationDuration = (2 + Math.random() * 4) + 's';
      star.style.animationDelay = (Math.random() * 5) + 's';
      wrap.appendChild(star);
    }
  }

  function buildBunting() {
    const host = document.getElementById('bunting');
    if (!host) return;

    function row(word, yTop, sag, startX, endX, w, h, offset) {
      const n = word.length;
      const step = (endX - startX) / n;
      const midX = (startX + endX) / 2;
      const ctrlY = yTop + sag * 2;

      let out = `<path d="M ${startX} ${yTop} Q ${midX} ${ctrlY} ${endX} ${yTop}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2.5"/>`;

      [...word].forEach((ch, i) => {
        const t = (i + 0.5) / n;
        const x = startX + step * (i + 0.5);
        const y = (1 - t) * (1 - t) * yTop + 2 * (1 - t) * t * ctrlY + t * t * yTop;
        const color = THEME_COLORS[(i + offset) % THEME_COLORS.length];
        const rot = i % 2 === 0 ? -4 : 4;

        out += `<g transform="rotate(${rot} ${x} ${y})">
          <path d="M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x} ${y + h} Z" fill="${color}"/>
          <text x="${x}" y="${y + h * 0.46}" text-anchor="middle" font-family="Sora, sans-serif"
                font-weight="800" font-size="${h * 0.42}" fill="#0a0e26">${ch}</text>
        </g>`;
      });

      return out;
    }

    host.innerHTML = `<svg viewBox="0 0 1000 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMin meet">
      ${row('GËZUAR', 22, 24, 195, 805, 96, 108, 0)}
      ${row('DITËLINDJEN', 170, 30, 105, 895, 74, 100, 2)}
    </svg>`;
  }

  buildStars();
  buildBunting();

  return { buildStars, buildBunting };
})();
