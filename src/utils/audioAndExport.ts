import { UI_TEXT } from '../data/i18n';
import { DecodedToken, LangCode, WeatherSnapshot } from '../types/oracle';

let sharedAudioCtx: AudioContext | null = null;
let soundEnabled = true;
let ambientActive = false;

interface AmbientEngine {
  choirOscs: OscillatorNode[];
  subOsc: OscillatorNode;
  chantSource: AudioBufferSourceNode | null;
  formant1: BiquadFilterNode;
  formant2: BiquadFilterNode;
  lfo: OscillatorNode;
  noise: AudioBufferSourceNode;
  windFilter: BiquadFilterNode;
  windGain: GainNode;
  master: GainNode;
  reverbBus: GainNode;
  timerId: number;
  condition: WeatherSnapshot['conditionKey'];
  step: number;
}

let ambientNodes: AmbientEngine | null = null;
let cachedGongBuffer: AudioBuffer | null = null;
let cachedChantBuffer: AudioBuffer | null = null;

function createWarmSaturator(ctx: AudioContext): WaveShaperNode {
  const shaper = ctx.createWaveShaper();
  const samples = 512;
  const curve = new Float32Array(samples);
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = Math.tanh(x * 1.85);
  }
  shaper.curve = curve;
  shaper.oversample = '2x';
  return shaper;
}

async function fetchAudioAsset(ctx: AudioContext, url: string): Promise<AudioBuffer | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const arr = await res.arrayBuffer();
    return await ctx.decodeAudioData(arr);
  } catch {
    return null;
  }
}

// Grand Shang Gong Major Pentatonic progression (massive low roots + warm Major thirds + ascending cadence)
// C2-G2-C3-E3-G3 -> F2-C3-F3-A3-C4 -> G2-D3-G3-B3-D4 -> C2-C3-G3-C4-E4 (ascending triumph)
const SACRIFICE_CHORDS = [
  [65.41, 98.0, 130.81, 164.81, 196.0],  // C2 Palace Tonic (Deep + Radiant Foundation)
  [87.31, 130.81, 174.61, 220.0, 261.63], // F2 Broad Uplift (IV Heroic Rise)
  [98.0, 146.83, 196.0, 246.94, 293.66],  // G2 Soaring Fifth (V Grand Expectation)
  [65.41, 130.81, 196.0, 261.63, 329.63], // C2 -> E4 Octave Resolution (Bright Ascending Finale)
];

// Open, warm ceremonial choral vowel formants ('aw' -> 'ah' -> 'oh' -> 'aa')
const VOWEL_FORMANTS: [number, number][] = [
  [560, 1020],
  [660, 1140],
  [520, 940],
  [690, 1200],
];

// Ascending Gong Major Pentatonic bronze chimes (C4 D4 E4 G4 A4 C5 D5 E5)
const CLEAR_PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
const RAIN_PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];

export function isSoundEnabled() {
  return soundEnabled;
}

export function isAmbientPlaying() {
  return ambientActive;
}

export function setSoundEnabled(val: boolean) {
  soundEnabled = val;
  if (!val) stopAmbientSoundscape();
}

function getAudioCtx(): AudioContext | null {
  if (!soundEnabled || typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function createHallReverb(ctx: AudioContext): ConvolverNode {
  const convolver = ctx.createConvolver();
  const length = Math.floor(ctx.sampleRate * 3.8);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const t = i / ctx.sampleRate;
      const decay = Math.exp(-t * 1.15);
      // Early temple hall stone reflections + deep tail
      const early = i < ctx.sampleRate * 0.11 && i % 480 === 0 ? 0.72 : 0;
      data[i] = ((Math.random() * 2 - 1) * decay * 0.48) + early * (ch === 0 ? 1 : -0.92);
    }
  }
  convolver.buffer = impulse;
  return convolver;
}

function triggerJianguDrum(ctx: AudioContext, dest: AudioNode) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(98, now);
  osc.frequency.exponentialRampToValueAtTime(42, now + 0.38);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.32, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);
  osc.connect(gain).connect(dest);
  osc.start(now);
  osc.stop(now + 1.0);

  // Drum skin transient thud
  const bufSize = Math.floor(ctx.sampleRate * 0.09);
  const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.25));
  }
  const hit = ctx.createBufferSource();
  hit.buffer = buf;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(220, now);
  const hGain = ctx.createGain();
  hGain.gain.setValueAtTime(0.2, now);
  hit.connect(lp).connect(hGain).connect(dest);
  hit.start(now);
}

function triggerBronzeBell(ctx: AudioContext, dest: AudioNode, freq: number, volume = 0.085, duration = 3.2) {
  const now = ctx.currentTime;
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(volume, now + 0.025);
  env.gain.exponentialRampToValueAtTime(0.0002, now + duration);
  env.connect(dest);

  // Ancient two-tone Shang Bianzhong / Yongzhong bronze partials
  const partials: [number, OscillatorType, number][] = [
    [1.0, 'sine', 0.6],
    [2.0, 'triangle', 0.22],
    [2.756, 'sine', 0.14], // authentic metallic bell partial
  ];
  for (const [ratio, type, amp] of partials) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq * ratio, now);
    const pGain = ctx.createGain();
    pGain.gain.value = amp;
    osc.connect(pGain).connect(env);
    osc.start(now);
    osc.stop(now + duration + 0.06);
  }
}

function triggerRainDrop(ctx: AudioContext, dest: AudioNode) {
  const now = ctx.currentTime;
  const freq = 1100 + Math.random() * 1400;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.62, now + 0.08);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.03, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0002, now + 0.14);
  osc.connect(gain).connect(dest);
  osc.start(now);
  osc.stop(now + 0.16);
}

export function startAmbientSoundscape(weather?: WeatherSnapshot | null) {
  const ctx = getAudioCtx();
  if (!ctx || ambientNodes) return;

  ambientActive = true;
  const condition = weather?.conditionKey || 'clear';
  const now = ctx.currentTime;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.24, now + 2.0);
  const saturator = createWarmSaturator(ctx);
  master.connect(saturator).connect(ctx.destination);

  // Grand Stone Hall Convolution Reverb Bus
  const reverb = createHallReverb(ctx);
  const reverbBus = ctx.createGain();
  reverbBus.gain.value = 0.85;
  reverbBus.connect(reverb).connect(master);

  // Multi-Voice Ceremonial Choir Bus (Formant-shaped unison & fifths chorus)
  const choirSum = ctx.createGain();
  choirSum.gain.value = 0.19;

  const formant1 = ctx.createBiquadFilter();
  formant1.type = 'bandpass';
  formant1.frequency.setValueAtTime(VOWEL_FORMANTS[0][0], now);
  formant1.Q.setValueAtTime(2.3, now);

  const formant2 = ctx.createBiquadFilter();
  formant2.type = 'bandpass';
  formant2.frequency.setValueAtTime(VOWEL_FORMANTS[0][1], now);
  formant2.Q.setValueAtTime(2.6, now);

  const f1Gain = ctx.createGain();
  f1Gain.gain.value = 0.85;
  const f2Gain = ctx.createGain();
  f2Gain.gain.value = 0.72;

  // Deep chest sub-bass foundation (65.41 Hz / C2 anchor) for monumental weight without mud
  const subOsc = ctx.createOscillator();
  subOsc.type = 'sine';
  subOsc.frequency.setValueAtTime(SACRIFICE_CHORDS[0][0], now);
  const subGain = ctx.createGain();
  subGain.gain.value = 0.16;
  subOsc.connect(subGain).connect(master);
  subOsc.start(now);

  // Warm body foundation so bass voices feel thick, noble, and radiant
  const bassWarmth = ctx.createBiquadFilter();
  bassWarmth.type = 'lowpass';
  bassWarmth.frequency.setValueAtTime(320, now);
  const bassGain = ctx.createGain();
  bassGain.gain.value = 0.46;

  choirSum.connect(formant1).connect(f1Gain).connect(reverbBus);
  choirSum.connect(formant2).connect(f2Gain).connect(reverbBus);
  choirSum.connect(bassWarmth).connect(bassGain).connect(master);
  f1Gain.connect(master);
  f2Gain.connect(master);

  // Spawn 10 detuned choral oscillator voices across 5 sacred intervals (2 singers per harmony part!)
  const initialChord = SACRIFICE_CHORDS[0];
  const choirOscs: OscillatorNode[] = [];
  const detunes = [-9, 8];
  initialChord.forEach((freq, voiceIdx) => {
    detunes.forEach((cents, dIdx) => {
      const osc = ctx.createOscillator();
      osc.type = voiceIdx <= 1 ? 'sawtooth' : dIdx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(cents, now);
      const vGain = ctx.createGain();
      vGain.gain.value = voiceIdx === 0 ? 0.24 : voiceIdx <= 2 ? 0.19 : 0.13;
      osc.connect(vGain).connect(choirSum);
      osc.start(now);
      choirOscs.push(osc);
    });
  });

  // Gentle choral vibrato/breathing LFO
  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(0.28, now);
  const lfoDepth = ctx.createGain();
  lfoDepth.gain.setValueAtTime(4.5, now);
  lfo.connect(lfoDepth);
  choirOscs.forEach((osc) => lfoDepth.connect(osc.detune));
  lfo.start(now);

  // Huan River atmospheric wind / rain texture
  const bufSize = ctx.sampleRate * 3;
  const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < bufSize; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.025 * white) / 1.025;
    data[i] = last * 1.4;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  noise.loop = true;

  const windFilter = ctx.createBiquadFilter();
  windFilter.type = 'bandpass';
  windFilter.frequency.setValueAtTime(condition === 'rain' || condition === 'storm' ? 920 : 340, now);
  windFilter.Q.setValueAtTime(condition === 'rain' ? 0.9 : 1.7, now);

  const windGain = ctx.createGain();
  windGain.gain.value = condition === 'rain' || condition === 'storm' ? 0.22 : 0.09;
  noise.connect(windFilter).connect(windGain).connect(master);
  noise.start(now);

  // Opening ceremonial strike: double Jiangu drum + twin Bronze bells
  triggerJianguDrum(ctx, master);
  window.setTimeout(() => {
    if (ambientNodes && sharedAudioCtx) triggerJianguDrum(sharedAudioCtx, master);
  }, 460);
  triggerBronzeBell(ctx, reverbBus, initialChord[3], 0.14, 4.0);
  triggerBronzeBell(ctx, reverbBus, initialChord[4], 0.11, 3.8);

  const timerId = window.setInterval(() => {
    if (!ambientNodes || !sharedAudioCtx) return;
    const engine = ambientNodes;
    const t = sharedAudioCtx.currentTime;
    const step = engine.step;

    // Shift sacred choral chord + vowel formant smoothly every 2 ticks (~4.6s)
    if (step % 2 === 0) {
      const chord = SACRIFICE_CHORDS[(step / 2) % SACRIFICE_CHORDS.length];
      const vowel = VOWEL_FORMANTS[(step / 2) % VOWEL_FORMANTS.length];
      engine.formant1.frequency.setTargetAtTime(vowel[0], t, 0.9);
      engine.formant2.frequency.setTargetAtTime(vowel[1], t, 0.9);
      engine.subOsc.frequency.setTargetAtTime(chord[0], t, 0.55);
      chord.forEach((freq, vIdx) => {
        engine.choirOscs[vIdx * 2]?.frequency.setTargetAtTime(freq, t, 0.45);
        engine.choirOscs[vIdx * 2 + 1]?.frequency.setTargetAtTime(freq, t, 0.45);
      });
      triggerJianguDrum(sharedAudioCtx, engine.master);
      window.setTimeout(() => {
        if (ambientNodes && sharedAudioCtx) triggerJianguDrum(sharedAudioCtx, engine.master);
      }, 480);
      // Resonant upward bronze chord chime on measure downbeat (Root -> Third -> Fifth)
      triggerBronzeBell(sharedAudioCtx, engine.reverbBus, chord[2], 0.11, 3.6);
      window.setTimeout(() => {
        if (ambientNodes && sharedAudioCtx) {
          triggerBronzeBell(sharedAudioCtx, engine.reverbBus, chord[3], 0.105, 3.5);
        }
      }, 260);
      window.setTimeout(() => {
        if (ambientNodes && sharedAudioCtx) {
          triggerBronzeBell(sharedAudioCtx, engine.reverbBus, chord[4], 0.095, 3.4);
        }
      }, 540);
    } else {
      // Interlude rising ceremonial bell phrase along Gong major pentatonic
      const scale =
        engine.condition === 'rain' || engine.condition === 'storm' || engine.condition === 'snow'
          ? RAIN_PENTATONIC
          : CLEAR_PENTATONIC;
      const bellFreq = scale[Math.floor(step / 2) % scale.length];
      triggerBronzeBell(sharedAudioCtx, engine.reverbBus, bellFreq, 0.09, 3.0);
    }

    if (engine.condition === 'rain' || engine.condition === 'storm') {
      triggerRainDrop(sharedAudioCtx, engine.reverbBus);
    }
    engine.step += 1;
  }, 2300);

  ambientNodes = {
    choirOscs,
    subOsc,
    chantSource: null,
    formant1,
    formant2,
    lfo,
    noise,
    windFilter,
    windGain,
    master,
    reverbBus,
    timerId,
    condition,
    step: 1,
  };

  // Load real human sacred chant & gong asynchronously: slow down & low-pass filter so voices sound solemn & indistinct
  Promise.all([
    cachedChantBuffer ? Promise.resolve(cachedChantBuffer) : fetchAudioAsset(ctx, './audio/ritual-chant.ogg'),
    cachedGongBuffer ? Promise.resolve(cachedGongBuffer) : fetchAudioAsset(ctx, './audio/ritual-gong.ogg'),
  ]).then(([chantBuf, gongBuf]) => {
    if (chantBuf) cachedChantBuffer = chantBuf;
    if (gongBuf) cachedGongBuffer = gongBuf;
    if (!ambientNodes || !sharedAudioCtx) return;

    if (gongBuf) {
      const gongSrc = sharedAudioCtx.createBufferSource();
      gongSrc.buffer = gongBuf;
      gongSrc.playbackRate.value = 0.92;
      const gGain = sharedAudioCtx.createGain();
      gGain.gain.value = 0.25;
      gongSrc.connect(gGain).connect(ambientNodes.reverbBus);
      gongSrc.start();
    }

    if (chantBuf) {
      const chantSrc = sharedAudioCtx.createBufferSource();
      chantSrc.buffer = chantBuf;
      chantSrc.loop = true;
      chantSrc.playbackRate.value = 0.9; // weighted majestic chorus without dark pitch-drop

      const muffleFilter = sharedAudioCtx.createBiquadFilter();
      muffleFilter.type = 'lowpass';
      muffleFilter.frequency.value = 760; // warm temple choir clarity while blurring crisp words in reverb
      muffleFilter.Q.value = 0.7;

      const chantGain = sharedAudioCtx.createGain();
      chantGain.gain.setValueAtTime(0.001, sharedAudioCtx.currentTime);
      chantGain.gain.exponentialRampToValueAtTime(0.24, sharedAudioCtx.currentTime + 2.2);

      chantSrc.connect(muffleFilter).connect(chantGain).connect(ambientNodes.reverbBus);
      chantSrc.start();
      ambientNodes.chantSource = chantSrc;
    }
  });
}

export function playRitualClimax() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const dest = ambientNodes ? ambientNodes.reverbBus : ctx.destination;
  triggerJianguDrum(ctx, ctx.destination);
  if (cachedGongBuffer) {
    const gongSrc = ctx.createBufferSource();
    gongSrc.buffer = cachedGongBuffer;
    gongSrc.playbackRate.value = 0.9;
    const gGain = ctx.createGain();
    gGain.gain.value = 0.26;
    gongSrc.connect(gGain).connect(dest);
    gongSrc.start();
  }
  // Ascending C Major Gong triumph chimes (C3 -> G3 -> C4 -> E4)
  triggerBronzeBell(ctx, dest, 130.81, 0.14, 3.6);
  window.setTimeout(() => triggerBronzeBell(ctx, dest, 196.0, 0.13, 3.5), 140);
  window.setTimeout(() => triggerBronzeBell(ctx, dest, 261.63, 0.13, 3.5), 280);
  window.setTimeout(() => triggerBronzeBell(ctx, dest, 329.63, 0.11, 3.4), 420);
}

export function updateAmbientWeather(weather: WeatherSnapshot | null) {
  if (!ambientNodes || !sharedAudioCtx || !weather) return;
  ambientNodes.condition = weather.conditionKey;
  const now = sharedAudioCtx.currentTime;
  const rainy = weather.conditionKey === 'rain' || weather.conditionKey === 'storm';
  ambientNodes.windFilter.frequency.setTargetAtTime(rainy ? 920 : 340, now, 0.8);
  ambientNodes.windGain.gain.setTargetAtTime(rainy ? 0.22 : 0.09, now, 0.8);
}

export function playBeatChime(index = 0) {
  if (!ambientActive) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const freq = CLEAR_PENTATONIC[index % CLEAR_PENTATONIC.length];
  triggerBronzeBell(ctx, ambientNodes ? ambientNodes.reverbBus : ctx.destination, freq, 0.055, 1.8);
}

export function stopAmbientSoundscape() {
  ambientActive = false;
  if (!ambientNodes || !sharedAudioCtx) return;
  const nodes = ambientNodes;
  ambientNodes = null;
  window.clearInterval(nodes.timerId);
  const now = sharedAudioCtx.currentTime;
  try {
    nodes.master.gain.setValueAtTime(Math.max(nodes.master.gain.value, 0.001), now);
    nodes.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    setTimeout(() => {
      try {
        nodes.choirOscs.forEach((osc) => osc.stop());
        nodes.subOsc.stop();
        nodes.chantSource?.stop();
        nodes.lfo.stop();
        nodes.noise.stop();
      } catch {
        // ignore stopped nodes
      }
    }, 650);
  } catch {
    // ignore cleanup errors
  }
}

export function playChiselTick() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(1280, now);
  osc.frequency.exponentialRampToValueAtTime(260, now + 0.04);
  gain.gain.setValueAtTime(0.07, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.05);
}

export function playBrushSweep() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const size = Math.floor(ctx.sampleRate * 0.09);
  const buf = ctx.createBuffer(1, size, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < size; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.sin((i / size) * Math.PI);
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1800, now);
  filter.Q.setValueAtTime(1.5, now);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.035, now);
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start(now);
}

export function playPageDissolve() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const freqs = [293.66, 440, 587.33];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, now + idx * 0.06);
    gain.gain.setValueAtTime(0.001, now + idx * 0.06);
    gain.gain.linearRampToValueAtTime(0.045, now + idx * 0.06 + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0004, now + idx * 0.06 + 1.3);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + idx * 0.06);
    osc.stop(now + idx * 0.06 + 1.35);
  });
}

export function playEmberSizzle(intensity = 0.5) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const bufferSize = Math.floor(ctx.sampleRate * 0.12);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(2100 + intensity * 2200, now);
  filter.Q.setValueAtTime(2.8, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.04 + intensity * 0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

  noise.connect(filter).connect(gain).connect(ctx.destination);
  noise.start(now);
}

export function playBoneCrackSound() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const bufferSize = Math.floor(ctx.sampleRate * 0.36);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    const spike = i < 420 ? 1 : Math.exp(-(i - 420) / (ctx.sampleRate * 0.035));
    data[i] = (Math.random() * 2 - 1) * spike;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(950, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.45, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

  noise.connect(hp).connect(gain).connect(ctx.destination);
  noise.start(now);

  // Bronze Bianqing / Bell chime
  const chime = ctx.createOscillator();
  const chimeGain = ctx.createGain();
  chime.type = 'sine';
  chime.frequency.setValueAtTime(392, now + 0.06);
  chime.frequency.exponentialRampToValueAtTime(389, now + 1.5);
  chimeGain.gain.setValueAtTime(0.001, now);
  chimeGain.gain.linearRampToValueAtTime(0.11, now + 0.08);
  chimeGain.gain.exponentialRampToValueAtTime(0.0005, now + 1.6);
  chime.connect(chimeGain).connect(ctx.destination);
  chime.start(now + 0.05);
  chime.stop(now + 1.65);
}

export function playSealStamp() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.17);
}

function drawGlyphOnCanvas(
  ctx: CanvasRenderingContext2D,
  paths: string[],
  viewBox: string,
  cx: number,
  cy: number,
  size: number,
  strokeColor: string,
  glowColor?: string
) {
  const parts = viewBox.split(/\s+/).map(Number);
  const vbW = parts[2] || 32;
  const vbH = parts[3] || 36;
  const scale = Math.min((size * 0.82) / vbW, (size * 0.82) / vbH);

  ctx.save();
  ctx.translate(cx - (vbW * scale) / 2, cy - (vbH * scale) / 2);
  ctx.scale(scale, scale);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = Math.max(1.6 / scale, 1.4);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (glowColor) {
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 14;
  }
  for (const d of paths) {
    const p = new Path2D(d);
    ctx.stroke(p);
  }
  ctx.restore();
}

export function exportMuseumPoster(params: {
  title: string;
  subtitle: string;
  footerNote: string;
  tokens: DecodedToken[];
  distanceKm: number;
  lang: LangCode;
  filename: string;
}) {
  const W = 1080;
  const H = 1920; // 9:16 Vertical Museum Poster
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createRadialGradient(W / 2, H * 0.36, 40, W / 2, H / 2, 980);
  grad.addColorStop(0, '#191510');
  grad.addColorStop(0.55, '#0D0C0E');
  grad.addColorStop(1, '#070709');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(200, 162, 90, 0.38)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  ctx.fillStyle = '#C8A25A';
  ctx.font = '600 22px Cinzel, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`ORACLE · 殷契   |   ${{ en: 'Anyang Yinxu Archive', zh: '安阳殷墟档案', fr: 'Archives de Yinxu', de: 'Archiv von Yinxu', es: 'Archivo de Yinxu', ja: '安陽殷墟の記録' }[params.lang]}`, W / 2, 130);

  ctx.fillStyle = '#EDE6D6';
  ctx.font = '600 58px Cinzel, "Noto Serif SC", serif';
  ctx.fillText(params.title.slice(0, 26), W / 2, 230);

  ctx.fillStyle = '#A89F8D';
  ctx.font = '400 28px "Cormorant Garamond", "Noto Serif SC", serif';
  const words = params.lang === 'zh' || params.lang === 'ja' ? [...params.subtitle] : params.subtitle.split(/\s+/);
  let line = '';
  let y = 300;
  for (const word of words) {
    const test = line && params.lang !== 'zh' && params.lang !== 'ja' ? `${line} ${word}` : line + word;
    if (ctx.measureText(test).width > W - 200) {
      ctx.fillText(line, W / 2, y);
      line = word;
      y += 42;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, W / 2, y);

  const shown = params.tokens.slice(0, 4);
  const cols = shown.length <= 2 ? shown.length : 2;
  const boxSize = shown.length === 1 ? 400 : 300;
  const startY = shown.length <= 2 ? 840 : 680;

  shown.forEach((tk, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const totalInRow = row === Math.ceil(shown.length / cols) - 1 ? shown.length - row * cols : cols;
    const spacing = boxSize + 56;
    const cx = W / 2 + (col - (totalInRow - 1) / 2) * spacing;
    const cy = startY + row * (boxSize + 88);

    ctx.save();
    ctx.strokeStyle = 'rgba(200, 162, 90, 0.3)';
    ctx.fillStyle = 'rgba(200, 162, 90, 0.03)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cx - boxSize / 2, cy - boxSize / 2, boxSize, boxSize, 22);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (tk.glyph) {
      drawGlyphOnCanvas(ctx, tk.glyph.paths, tk.glyph.viewBox, cx, cy - 12, boxSize * 0.72, '#FFD97D', 'rgba(232,122,62,0.5)');
      ctx.fillStyle = '#C8A25A';
      ctx.font = '600 22px "Noto Serif SC", serif';
      ctx.fillText(`${tk.glyph.char} · jgw-${String(tk.glyph.id).padStart(4, '0')}`, cx, cy + boxSize / 2 - 22);
    } else {
      ctx.fillStyle = '#FFD97D';
      ctx.font = '600 120px "Noto Serif SC", serif';
      ctx.fillText(tk.concept.char, cx, cy + 32);
    }
  });

  ctx.strokeStyle = 'rgba(200, 162, 90, 0.25)';
  ctx.beginPath();
  ctx.moveTo(140, 1520);
  ctx.lineTo(W - 140, 1520);
  ctx.stroke();

  ctx.fillStyle = '#EDE6D6';
  ctx.font = '400 28px "Noto Serif SC", serif';
  ctx.fillText(params.footerNote, W / 2, 1600, W - 180);

  ctx.fillStyle = '#C8A25A';
  ctx.font = '600 21px Inter, sans-serif';
  ctx.fillText(`36.12°N, 114.31°E · ${params.distanceKm.toLocaleString(params.lang)} ${UI_TEXT[params.lang].kmFromAnyang}`, W / 2, 1680);

  ctx.fillStyle = '#756E61';
  ctx.font = '400 18px Inter, sans-serif';
  ctx.fillText('YinQiWenYuan · Xiaoxuetang · npj Heritage Science jgw-1203', W / 2, 1740);

  const link = document.createElement('a');
  link.download = params.filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
