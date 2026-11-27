/* ══════════════════════════════════════════════════════
   audio.js — zërat e sintetizuar me Web Audio API
   (pa skedarë audio shtesë)
   ══════════════════════════════════════════════════════ */

const Sound = (() => {
  let ctx = null;

  function context() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  /* Zë plasjeje tullumbaceje: një kërcitje e shkurtër zhurme
     plus një "thump" i ulët që i jep trup. */
  function pop() {
    const ac = context();
    if (!ac) return;

    const now = ac.currentTime;

    // 1) kërcitja — zhurmë e filtruar që bie shpejt
    const dur = 0.14;
    const buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.4);
    }

    const noise = ac.createBufferSource();
    noise.buffer = buffer;

    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1700, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + dur);
    filter.Q.value = 1.1;

    const noiseGain = ac.createGain();
    noiseGain.gain.setValueAtTime(0.55, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter).connect(noiseGain).connect(ac.destination);
    noise.start(now);
    noise.stop(now + dur);

    // 2) trupi — sinusoidë që zbret shpejt në frekuencë
    const osc = ac.createOscillator();
    const oscGain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.13);
    oscGain.gain.setValueAtTime(0.4, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(oscGain).connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  /* Zë i butë për çdo klikim të dhuratës */
  function giftClick() {
    const ac = context();
    if (!ac) return;

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(780, now);
    osc.frequency.exponentialRampToValueAtTime(430, now + 0.07);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.32, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc.connect(gain).connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  /* Shpërthim i madh për dhuratën e hapur */
  function explosion() {
    const ac = context();
    if (!ac) return;

    const now = ac.currentTime;

    // 1) goditja e ulët që ndihet në gjoks
    const sub = ac.createOscillator();
    const subGain = ac.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(150, now);
    sub.frequency.exponentialRampToValueAtTime(32, now + 0.75);
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.exponentialRampToValueAtTime(0.7, now + 0.02);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    sub.connect(subGain).connect(ac.destination);
    sub.start(now);
    sub.stop(now + 0.9);

    // 2) trupi i shpërthimit — zhurmë me filtër që zbret
    const dur = 0.9;
    const buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 1.8);
    }

    const noise = ac.createBufferSource();
    noise.buffer = buffer;

    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3000, now);
    filter.frequency.exponentialRampToValueAtTime(140, now + dur);

    const noiseGain = ac.createGain();
    noiseGain.gain.setValueAtTime(0.6, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter).connect(noiseGain).connect(ac.destination);
    noise.start(now);
    noise.stop(now + dur);
  }

  return { pop, giftClick, explosion };
})();
