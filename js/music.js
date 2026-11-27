/* ══════════════════════════════════════════════════════
   music.js — muzika e sfondit dhe butoni 🔇 / 🔊
   ══════════════════════════════════════════════════════ */

const Music = (() => {
  const audio = document.getElementById('bgMusic');
  const button = document.getElementById('musicBtn');
  let playing = false;

  audio.addEventListener('error', () => { button.textContent = '⚠️'; });

  function play() {
    if (playing) return;
    audio.play()
      .then(() => { playing = true; button.textContent = '🔊'; })
      .catch(() => { button.textContent = '⚠️'; });
  }

  function stop() {
    audio.pause();
    playing = false;
    button.textContent = '🔇';
  }

  button.addEventListener('click', () => { playing ? stop() : play(); });

  return { play, stop, get playing() { return playing; } };
})();
