/* ══════════════════════════════════════════════════════
   countdown.js — numëruesi deri në ditëlindjen e radhës

   Gjithmonë shfaq datën e ardhshme: nëse ditëlindja e
   këtij viti ka kaluar (ose është sot), numërimi shkon
   automatikisht te e njëjta datë e vitit të ardhshëm.
   ══════════════════════════════════════════════════════ */

const Countdown = (() => {
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');

  const target = nextBirthdayDate();

  function nextBirthdayDate() {
    const now = new Date();
    let date = new Date(now.getFullYear(), BIRTHDAY.month - 1, BIRTHDAY.day, 0, 0, 0);
    while (date - now <= 0) {
      date = new Date(date.getFullYear() + 1, BIRTHDAY.month - 1, BIRTHDAY.day, 0, 0, 0);
    }
    return date;
  }

  function tick() {
    let diff = target - new Date();
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / 86400000); diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000); diff -= hours * 3600000;
    const mins = Math.floor(diff / 60000); diff -= mins * 60000;
    const secs = Math.floor(diff / 1000);

    elDays.textContent = days;
    elHours.textContent = String(hours).padStart(2, '0');
    elMins.textContent = String(mins).padStart(2, '0');
    elSecs.textContent = String(secs).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);

  return { tick, get target() { return target; } };
})();
