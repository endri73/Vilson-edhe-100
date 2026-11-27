/* ══════════════════════════════════════════════════════
   intro.js — perdja e hyrjes: dhurata e madhe, 5 klikime,
   shpërthimi dhe hapja e faqes
   ══════════════════════════════════════════════════════ */

const IntroGate = (() => {
  const gate = document.getElementById('introGate');
  const gift = document.getElementById('gateGift');
  const pips = [...document.querySelectorAll('#gatePips .pip')];

  const CLICKS_NEEDED = 5;
  let clicks = 0;
  let opened = false;

  function openSite() {
    gate.classList.add('gone');
    document.body.classList.remove('gate-locked');
    setTimeout(() => gate.remove(), 900);

    Balloons.start();
    setTimeout(() => Effects.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.4, 50), 200);
  }

  function explode() {
    opened = true;
    gift.classList.add('open');
    Sound.explosion();

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    for (let i = 0; i < 3; i++) setTimeout(() => Effects.shockwave(cx, cy), i * 140);
    Effects.burstConfetti(cx, cy, 170);
    Effects.fireworks(14, 140);

    setTimeout(() => gift.classList.add('boom'), 260);
    setTimeout(openSite, 750);
  }

  gift.addEventListener('click', () => {
    if (opened) return;

    gift.classList.remove('shake');
    void gift.offsetWidth;
    gift.classList.add('shake');

    clicks++;
    Sound.giftClick();
    if (pips[clicks - 1]) pips[clicks - 1].classList.add('filled');

    const rect = gift.getBoundingClientRect();
    Effects.burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);

    if (clicks >= CLICKS_NEEDED) explode();
  });

  return { get opened() { return opened; } };
})();
