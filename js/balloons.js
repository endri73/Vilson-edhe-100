/* ══════════════════════════════════════════════════════
   balloons.js — tullumbacet që ngjiten, plasja me zë,
   numëruesi dhe ruajtja në localStorage
   ══════════════════════════════════════════════════════ */

const Balloons = (() => {
  const layer = document.getElementById('balloonLayer');
  const counterNum = document.getElementById('counterNum');

  let active = 0;
  let popped = parseInt(localStorage.getItem(STORAGE_KEY), 10) || 0;

  /* Telefon (ekran i vogël) → tullumbace pak më të vogla; desktop → si më parë */
  const MOBILE_QUERY = '(max-width: 600px)';
  function randomSize() {
    return window.matchMedia(MOBILE_QUERY).matches
      ? 32 + Math.random() * 14 // 32–46px
      : 46 + Math.random() * 24; // 46–70px
  }

  counterNum.textContent = popped;

  function updateCounter() {
    counterNum.textContent = popped;
    localStorage.setItem(STORAGE_KEY, String(popped));
  }

  function burstRing(x, y, color) {
    const ring = document.createElement('div');
    ring.className = 'balloon-burst';
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    ring.style.borderColor = color;
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 550);
  }

  function spawn() {
    if (REDUCE_MOTION || active >= MAX_BALLOONS) return;
    active++;

    const balloon = document.createElement('div');
    balloon.className = 'balloon';

    const color = THEME_COLORS[Math.floor(Math.random() * THEME_COLORS.length)];
    const size = randomSize();
    const duration = 11 + Math.random() * 7;

    balloon.style.setProperty('--size', size + 'px');
    balloon.style.setProperty('--dur', duration + 's');
    balloon.style.setProperty('--drift', (Math.random() * 70 - 35) + 'px');
    balloon.style.setProperty('--start-x', ((3 + Math.random() * 92) / 100) * window.innerWidth + 'px');
    balloon.style.setProperty('--glow', color);
    balloon.style.background = `radial-gradient(circle at 32% 28%, rgba(255,255,255,.75), ${color} 45%, ${color})`;
    balloon.style.color = color;

    function release() {
      balloon.remove();
      active--;
      if (!REDUCE_MOTION) setTimeout(spawn, 500 + Math.random() * 1500);
    }

    balloon.addEventListener('animationend', release);

    balloon.addEventListener('click', (event) => {
      if (balloon.classList.contains('popped')) return;

      balloon.classList.add('popped');
      Sound.pop();
      burstRing(event.clientX, event.clientY, color);

      popped++;
      updateCounter();
      Effects.burstConfetti(event.clientX, event.clientY, 16);

      setTimeout(release, 200);
    });

    layer.appendChild(balloon);
  }

  /* Nisja me tullumbace të shpërndara */
  function start() {
    if (REDUCE_MOTION) return;
    for (let i = 0; i < MAX_BALLOONS; i++) setTimeout(spawn, i * 350);
  }

  /* Plotëson vendet bosh pa hequr ato që janë në ekran */
  function topUp() {
    if (REDUCE_MOTION) return;
    const missing = Math.max(0, MAX_BALLOONS - active);
    for (let i = 0; i < missing; i++) setTimeout(spawn, i * 500);
  }

  function resetCounter() {
    popped = 0;
    updateCounter();
  }

  return { start, topUp, resetCounter, get active() { return active; } };
})();
