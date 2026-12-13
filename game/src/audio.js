"use strict";
/* Synthesized audio: guzheng-ish plucks, paper rustle, temple bells. No assets. */
const SFX = (() => {
  /* Native randomness only: seeded runs reseed Math.random for gameplay,
     and noise buffers must not consume that deterministic stream. */
  const sfxRandom = Math.random.bind(Math);
  let ctx = null, master = null, muted = false, volume = 0.49;
  function applyGain() { if (master) master.gain.value = muted ? 0 : volume; }
  function ensure() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); applyGain(); master.connect(ctx.destination);
      startDrone();
      startMusic();
    } catch (e) { return false; }
    return true;
  }
  function tone(freq, dur, type, vol, slideTo, delay) {
    if (!ensure() || muted) return;
    const t = ctx.currentTime + (delay || 0);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol || 0.2, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, vol, filterFreq, delay) {
    if (!ensure() || muted) return;
    const t = ctx.currentTime + (delay || 0);
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (sfxRandom() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = filterFreq || 1800; f.Q.value = 0.8;
    const g = ctx.createGain(); g.gain.value = vol || 0.15;
    src.connect(f); f.connect(g); g.connect(master); src.start(t);
  }
  function pluck(note, delay, vol) { // pentatonic guzheng pluck
    const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
    const f = 220 * Math.pow(2, scale[note % scale.length] / 12);
    tone(f, 0.9, "triangle", vol || 0.16, null, delay);
    tone(f * 2, 0.4, "sine", (vol || 0.16) * 0.35, null, delay);
    noise(0.05, 0.05, 3200, delay);
  }
  function startDrone() {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = "sawtooth"; o.frequency.value = 55; f.type = "lowpass"; f.frequency.value = 160;
    g.gain.value = 0.035; o.connect(f); f.connect(g); g.connect(master); o.start();
    const lfo = ctx.createOscillator(), lg = ctx.createGain();
    lfo.frequency.value = 0.07; lg.gain.value = 40; lfo.connect(lg); lg.connect(f.frequency); lfo.start();
  }
  /* ---- generative music: one sequencer, four moods ----
     The game already tracks a mood (title/map/combat/boss) for the
     backdrop; the score follows the same signal. A lookahead scheduler
     (200ms tick, 0.5s horizon) lays 8th-note steps on the audio clock,
     so tempo changes land on the next step instead of restarting the
     song. Everything routes through the master gain, so the volume
     slider and mute govern music and effects together. Native
     randomness only — the seeded gameplay stream is never touched. */
  const MOODS = {
    title:  { bpm: 54,  root: 220.00, scale: [0, 2, 4, 7, 9, 12, 14, 16],
              melody: [4, -1, -1, 3, -1, -1, 2, -1, 1, -1, -1, 2, -1, 0, -1, -1],
              shifts: [0, 0, -4, -2], drumEvery: 0, bassEvery: 16, vol: 0.11 },
    map:    { bpm: 68,  root: 196.00, scale: [0, 2, 4, 7, 9, 12, 14, 16],
              melody: [2, -1, 3, -1, 4, -1, 3, 2, 1, -1, 2, -1, 3, -1, -1, -1],
              shifts: [0, -2, 3, -4], drumEvery: 8, bassEvery: 8, vol: 0.10 },
    combat: { bpm: 96,  root: 174.61, scale: [0, 2, 3, 7, 9, 12, 14, 15],
              melody: [4, -1, 4, 5, -1, 4, 3, -1, 4, -1, 6, 5, 4, 3, 2, -1],
              shifts: [0, 0, 3, -2], drumEvery: 4, bassEvery: 4, vol: 0.09 },
    boss:   { bpm: 108, root: 164.81, scale: [0, 3, 5, 7, 10, 12, 15, 17],
              melody: [4, 4, -1, 5, 4, -1, 3, 4, 6, -1, 5, 4, 3, 2, 1, -1],
              shifts: [0, 1, 0, -4], drumEvery: 2, bassEvery: 4, vol: 0.10 },
  };
  let musicMood = "title", musicOn = true, musicTimer = null;
  let musicStep = 0, musicNextTime = 0, musicNotes = 0;
  function noteAt(root, semis, delay, vol, dur) {
    const f = root * Math.pow(2, semis / 12);
    tone(f, dur || 0.9, "triangle", vol, null, delay);
    tone(f * 2, (dur || 0.9) * 0.45, "sine", vol * 0.32, null, delay);
    musicNotes++;
  }
  function scheduleStep(step, when) {
    const m = MOODS[musicMood] || MOODS.title;
    const delay = Math.max(0, when - ctx.currentTime);
    const bar = Math.floor(step / 16) % 4;
    const root = m.root * Math.pow(2, (m.shifts[bar] || 0) / 12);
    const deg = m.melody[step % 16];
    if (deg >= 0) noteAt(root, m.scale[deg % m.scale.length], delay, m.vol);
    if (m.bassEvery && step % m.bassEvery === 0)
      noteAt(root / 2, 0, delay, m.vol * 0.9, 1.4);
    if (m.drumEvery && step % m.drumEvery === 0) {
      tone(74, 0.2, "sine", musicMood === "boss" ? 0.20 : 0.13, 42, delay);
      noise(0.05, 0.035, 420, delay);
      musicNotes++;
    }
    if (step % 32 === 0) { // temple bell tolls over every mood
      tone(root * 2, 2.4, "sine", 0.045, null, delay);
      tone(root * 3, 1.7, "sine", 0.02, null, delay);
      musicNotes++;
    }
  }
  function musicTick() {
    if (!ctx) return;
    const m = MOODS[musicMood] || MOODS.title;
    const stepDur = 60 / m.bpm / 2;
    if (musicNextTime < ctx.currentTime) musicNextTime = ctx.currentTime + 0.06;
    while (musicNextTime < ctx.currentTime + 0.5) {
      scheduleStep(musicStep, musicNextTime);
      musicStep++;
      musicNextTime += stepDur;
    }
  }
  function startMusic() {
    if (!musicOn || !ctx || musicTimer) return;
    musicNextTime = ctx.currentTime + 0.08;
    musicTick();
    musicTimer = setInterval(musicTick, 200);
  }
  function stopMusic() {
    if (musicTimer) clearInterval(musicTimer);
    musicTimer = null;
  }
  return {
    unlock: ensure,
    setMood(m) {
      if (MOODS[m] && m !== musicMood) {
        musicMood = m;
        // Land the new tempo on the next step, never in a burst.
        if (ctx && musicNextTime < ctx.currentTime + 0.05)
          musicNextTime = ctx.currentTime + 0.05;
      }
      return musicMood;
    },
    setMusic(on) {
      musicOn = !!on;
      if (musicOn) { if (ctx) startMusic(); }
      else stopMusic();
      return musicOn;
    },
    musicState() {
      return { mood: musicMood, on: musicOn, playing: !!musicTimer,
               step: musicStep, notes: musicNotes };
    },
    toggle() { muted = !muted; applyGain(); return muted; },
    setVolume(v) {
      volume = Math.max(0, Math.min(1, Number(v) || 0)) * 0.7;
      if (volume > 0) muted = false;
      applyGain();
      return muted || volume === 0;
    },
    volume() { return Math.round(volume / 0.7 * 100); },
    muted() { return muted || volume === 0; },
    draw() { noise(0.12, 0.1, 2400); },
    play() { pluck(4 + Math.floor(sfxRandom() * 4)); noise(0.08, 0.08, 2000); },
    hit() { noise(0.16, 0.22, 700); tone(140, 0.18, "square", 0.1, 60); },
    block() { tone(520, 0.25, "sine", 0.14); tone(780, 0.3, "sine", 0.08, null, 0.04); },
    hurt() { tone(220, 0.3, "sawtooth", 0.14, 90); },
    die() { tone(400, 0.8, "triangle", 0.16, 50); noise(0.5, 0.12, 500); },
    coin() { tone(1320, 0.12, "sine", 0.12); tone(1760, 0.22, "sine", 0.1, null, 0.07); },
    relic() { [0, 4, 7, 9].forEach((n, i) => pluck(n, i * 0.11, 0.18)); },
    turn() { tone(660, 0.2, "sine", 0.1); },
    victory() { [4, 7, 9, 11, 14].forEach((n, i) => pluck(n, i * 0.14, 0.2)); },
    defeat() { [7, 4, 2, 0].forEach((n, i) => tone(220 * Math.pow(2, n / 12), 0.9, "triangle", 0.16, null, i * 0.3)); },
    bell() { tone(196, 2.2, "sine", 0.22); tone(294, 1.6, "sine", 0.1); tone(392, 1.1, "sine", 0.06); },
  };
})();
