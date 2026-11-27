/* ══════════════════════════════════════════════════════
   reset.js — butoni ↺: zero numëruesin, ndez qirinjtë,
   por i lë tullumbacet që janë në ekran
   ══════════════════════════════════════════════════════ */

(function initResetButton() {
  const button = document.getElementById('resetBtn');
  if (!button) return;

  button.addEventListener('click', () => {
    Balloons.resetCounter();
    Cake.relight();
    Balloons.topUp();
  });
})();
