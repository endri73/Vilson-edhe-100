/* ══════════════════════════════════════════════════════
   cake.js — qirinjtë: fikja, tymi dhe urimi final
   ══════════════════════════════════════════════════════ */

const Cake = (() => {
  const candles = [...document.querySelectorAll('.candle')];
  let extinguished = 0;

  function extinguish(candle) {
    if (candle.classList.contains('out')) return;

    candle.classList.add('out');
    const flame = candle.querySelector('.flame');
    if (flame) flame.classList.add('extinguished');

    const rect = (flame || candle).getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    Effects.createSmoke(cx, cy);
    Effects.sparks(cx, cy);

    extinguished++;

    if (extinguished === candles.length) {
      Music.play();
      Effects.celebrateAllCandlesOut();
      Effects.burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 40);
      setTimeout(() => Effects.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.42, 40), 450);
    }
  }

  candles.forEach(candle => {
    candle.addEventListener('click', () => extinguish(candle));
  });

  function relight() {
    extinguished = 0;
    candles.forEach(candle => {
      candle.classList.remove('out');
      const flame = candle.querySelector('.flame');
      if (flame) flame.classList.remove('extinguished');
    });
  }

  return { relight, get total() { return candles.length; } };
})();
