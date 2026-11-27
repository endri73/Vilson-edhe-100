/* ══════════════════════════════════════════════════════
   effects.js — fishekzjarrët, konfeti, tymi dhe valët
   ══════════════════════════════════════════════════════ */

const Effects = (() => {
  const canvas = document.getElementById('fwCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function launchFirework(x, y) {
    const color = THEME_COLORS[Math.floor(Math.random() * THEME_COLORS.length)];
    const count = 36;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
      const speed = 1.7 + Math.random() * 2.6;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1, color, size: 1.8 + Math.random() * 1.8
      });
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.035; p.life -= 0.014;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0);
    requestAnimationFrame(loop);
  }
  loop();

  function randomSkyPoint() {
    return [
      canvas.width * (0.08 + Math.random() * 0.84),
      canvas.height * (0.08 + Math.random() * 0.62)
    ];
  }

  /* Serial fishekzjarrësh */
  function fireworks(count, interval) {
    let n = 0;
    const timer = setInterval(() => {
      launchFirework(...randomSkyPoint());
      if (++n >= count) clearInterval(timer);
    }, interval);
  }

  const celebrateBig = () => fireworks(14, 220);
  const celebrateAllCandlesOut = () => fireworks(20, 180);

  function burstConfetti(x, y, count) {
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const size = 5 + Math.random() * 6;
      piece.style.width = size + 'px';
      piece.style.height = (size * 0.45) + 'px';
      piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      piece.style.left = x + 'px';
      piece.style.top = y + 'px';
      document.body.appendChild(piece);

      const angle = Math.random() * Math.PI * 2;
      const distance = 70 + Math.random() * 170;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 90;
      const rot = Math.random() * 720 - 360;
      const dur = 1100 + Math.random() * 900;

      piece.animate([
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy + 420}px) rotate(${rot}deg)`, opacity: 0 }
      ], { duration: dur, easing: 'cubic-bezier(.25,.46,.45,.94)' });

      setTimeout(() => piece.remove(), dur);
    }
  }

  function createSmoke(x, y) {
    for (let i = 0; i < 6; i++) {
      const smoke = document.createElement('div');
      smoke.className = 'smoke-particle';
      const size = 10 + Math.random() * 18;
      smoke.style.width = size + 'px';
      smoke.style.height = size + 'px';
      smoke.style.left = (x + (Math.random() - 0.5) * 18) + 'px';
      smoke.style.top = (y + (Math.random() - 0.5) * 10) + 'px';
      smoke.style.setProperty('--dx', (Math.random() - 0.5) * 70 + 'px');
      smoke.style.setProperty('--dy', -(40 + Math.random() * 80) + 'px');
      document.body.appendChild(smoke);
      setTimeout(() => smoke.remove(), 1400);
    }
  }

  /* Valë rrethore (përdoret nga hyrja e dhuratës) */
  function shockwave(x, y) {
    const wave = document.createElement('div');
    wave.className = 'shockwave';
    wave.style.left = x + 'px';
    wave.style.top = y + 'px';
    document.body.appendChild(wave);
    setTimeout(() => wave.remove(), 950);
  }

  /* Shkëndija të vogla në pikën e dhënë */
  function sparks(x, y, count = 8) {
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('div');
      spark.style.cssText = `
        position:fixed; width:${3 + Math.random() * 4}px; height:${3 + Math.random() * 4}px;
        background:${CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]};
        border-radius:50%; pointer-events:none; z-index:999;
        left:${x}px; top:${y}px;
        box-shadow:0 0 8px rgba(255,209,102,.7);`;
      document.body.appendChild(spark);

      const angle = Math.random() * Math.PI * 2;
      const dist = 30 + Math.random() * 55;
      spark.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 40}px) scale(0)`, opacity: 0 }
      ], { duration: 600 + Math.random() * 400, easing: 'ease-out' });

      setTimeout(() => spark.remove(), 1100);
    }
  }

  return {
    launchFirework,
    fireworks,
    celebrateBig,
    celebrateAllCandlesOut,
    burstConfetti,
    createSmoke,
    shockwave,
    sparks
  };
})();
