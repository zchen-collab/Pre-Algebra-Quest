// ===== PRE-ALGEBRA QUEST — SOUND ENGINE =====
// Pure Web Audio API — no audio files needed.
// All sounds are synthesized programmatically.

const Sounds = (() => {
  let ctx = null;
  let enabled = true;
  let masterVolume = 0.5;

  // Lazy-init AudioContext (must be triggered by user gesture)
  function getCtx() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        console.warn('Web Audio not supported');
        return null;
      }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // ── Core synth helpers ────────────────────────────────────────────────────

  function playTone(freq, type, startTime, duration, gainVal, fadeOut = true) {
    const c = getCtx();
    if (!c || !enabled) return;

    const osc = c.createOscillator();
    const gain = c.createGain();
    const master = c.createGain();

    osc.connect(gain);
    gain.connect(master);
    master.connect(c.destination);

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(gainVal * masterVolume, startTime);

    if (fadeOut) {
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    }

    master.gain.setValueAtTime(masterVolume, startTime);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  function playNoise(startTime, duration, gainVal) {
    const c = getCtx();
    if (!c || !enabled) return;

    const bufferSize = c.sampleRate * duration;
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const source = c.createBufferSource();
    source.buffer = buffer;

    const gain = c.createGain();
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 200;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);

    gain.gain.setValueAtTime(gainVal * masterVolume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    source.start(startTime);
    source.stop(startTime + duration + 0.05);
  }

  // ── Sound effects ─────────────────────────────────────────────────────────

  /** Bright ascending arpeggio — correct answer */
  function correct() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    const notes = [523, 659, 784, 1047]; // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      playTone(freq, 'sine', t + i * 0.08, 0.25, 0.3);
    });
  }

  /** Low descending buzz — wrong answer */
  function wrong() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    playTone(220, 'sawtooth', t, 0.15, 0.25);
    playTone(180, 'sawtooth', t + 0.1, 0.2, 0.2);
    playTone(150, 'square', t + 0.2, 0.25, 0.15);
  }

  /** Short click — button press */
  function click() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    playTone(800, 'sine', t, 0.06, 0.15);
  }

  /** Dramatic fanfare — victory */
  function victory() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    // Triumphant chord progression
    const melody = [523, 659, 784, 659, 784, 1047];
    melody.forEach((freq, i) => {
      playTone(freq, 'triangle', t + i * 0.12, 0.3, 0.35);
    });
    // Bass
    playTone(131, 'sine', t, 0.7, 0.2);
    playTone(196, 'sine', t + 0.36, 0.5, 0.2);
  }

  /** Sad descending — defeat */
  function defeat() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    const notes = [392, 349, 330, 294, 262];
    notes.forEach((freq, i) => {
      playTone(freq, 'triangle', t + i * 0.18, 0.35, 0.3);
    });
  }

  /** Boss roar — boss battle start */
  function bossIntro() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    // Low rumble
    playTone(55, 'sawtooth', t, 0.4, 0.3);
    playTone(73, 'sawtooth', t + 0.1, 0.4, 0.25);
    playTone(55, 'square', t + 0.3, 0.5, 0.2);
    playNoise(t + 0.2, 0.3, 0.15);
    // Stinger
    playTone(880, 'sine', t + 0.5, 0.15, 0.3);
    playTone(1100, 'sine', t + 0.6, 0.2, 0.25);
  }

  /** Sparkle — level up */
  function levelUp() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    // Rising sparkle
    for (let i = 0; i < 8; i++) {
      const freq = 400 + i * 150;
      playTone(freq, 'sine', t + i * 0.07, 0.2, 0.25);
    }
    // Final chord
    [523, 659, 784, 1047].forEach((f, i) => {
      playTone(f, 'sine', t + 0.6, 0.5, 0.2);
    });
  }

  /** Whoosh — screen transition */
  function transition() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.connect(gain);
    gain.connect(c.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(200, t);
    osc.frequency.exponentialRampToValueAtTime(600, t + 0.15);
    gain.gain.setValueAtTime(0.15 * masterVolume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc.start(t);
    osc.stop(t + 0.25);
  }

  /** Streak fire — streak milestone */
  function streak() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    playTone(880, 'sine', t, 0.1, 0.3);
    playTone(1100, 'sine', t + 0.08, 0.1, 0.3);
    playTone(1320, 'sine', t + 0.16, 0.15, 0.35);
  }

  /** Hint chime */
  function hint() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    playTone(1047, 'sine', t, 0.15, 0.2);
    playTone(784, 'sine', t + 0.1, 0.15, 0.15);
  }

  /** Damage thud — taking damage */
  function damage() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    playTone(100, 'square', t, 0.1, 0.3);
    playNoise(t, 0.12, 0.2);
  }

  /** Timed challenge tick */
  function tick() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    playTone(1200, 'square', t, 0.04, 0.08);
  }

  /** Urgent tick — last 5 seconds */
  function urgentTick() {
    const c = getCtx();
    if (!c || !enabled) return;
    const t = c.currentTime;
    playTone(1600, 'square', t, 0.05, 0.12);
  }

  // ── Settings ──────────────────────────────────────────────────────────────

  function setEnabled(val) {
    enabled = val;
    localStorage.setItem('paq_sound', val ? '1' : '0');
  }

  function setVolume(val) {
    masterVolume = Math.max(0, Math.min(1, val));
    localStorage.setItem('paq_volume', masterVolume.toString());
  }

  function loadSettings() {
    const s = localStorage.getItem('paq_sound');
    const v = localStorage.getItem('paq_volume');
    if (s !== null) enabled = s === '1';
    if (v !== null) masterVolume = parseFloat(v);
  }

  function isEnabled() { return enabled; }
  function getVolume() { return masterVolume; }

  // Load settings on module init
  loadSettings();

  return {
    correct, wrong, click, victory, defeat,
    bossIntro, levelUp, transition, streak,
    hint, damage, tick, urgentTick,
    setEnabled, setVolume, isEnabled, getVolume, loadSettings
  };
})();
