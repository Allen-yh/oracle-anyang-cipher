import { UI_TEXT } from '../data/i18n';
import { DecodedToken, LangCode, WeatherSnapshot } from '../types/oracle';
import { saveCanvasImage } from './mediaExport';

let sharedAudioCtx: AudioContext | null = null;
let soundEnabled = true;
let ambientActive = false;

export interface AudioStatusSnapshot {
  phase: 'idle' | 'loading' | 'playing' | 'error';
  mode: 'full' | 'lite' | 'synth';
}

let audioStatus: AudioStatusSnapshot = { phase: 'idle', mode: 'full' };
const audioListeners = new Set<(s: AudioStatusSnapshot) => void>();

function publishAudioStatus(next: AudioStatusSnapshot) {
  audioStatus = next;
  audioListeners.forEach((cb) => cb(next));
}

export function getAudioStatus(): AudioStatusSnapshot {
  return audioStatus;
}

export function subscribeAudioStatus(cb: (s: AudioStatusSnapshot) => void): () => void {
  audioListeners.add(cb);
  cb(audioStatus);
  return () => {
    audioListeners.delete(cb);
  };
}

interface AmbientEngine {
  bgmAudio: HTMLAudioElement;
  fadeTimerId: number | null;
  stallTimerId: number | null;
  synthTimerId: number | null;
  noise: AudioBufferSourceNode;
  windFilter: BiquadFilterNode;
  windGain: GainNode;
  master: GainNode;
  reverbBus: GainNode;
  timerId: number;
  condition: WeatherSnapshot['conditionKey'];
  cleanupEvents: () => void;
}

let ambientNodes: AmbientEngine | null = null;
let cachedGongBuffer: AudioBuffer | null = null;
let reusableBgmAudio: HTMLAudioElement | null = null;
let bgmFadeOutTimer: number | null = null;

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

// Epic Historical Shang Pentatonic Scale (D F G A C D F) used for chimes & atmospheric raindrops
const CLEAR_PENTATONIC = [146.83, 174.61, 196.0, 220.0, 261.63, 293.66, 349.23, 440.0, 587.33];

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
  const length = Math.floor(ctx.sampleRate * 4.8);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const t = i / ctx.sampleRate;
      const decay = Math.exp(-t * 0.92);
      // Cavernous stone sanctuary early reflections + sweeping canyon tail
      const early = i < ctx.sampleRate * 0.14 && i % 560 === 0 ? 0.78 : 0;
      data[i] = ((Math.random() * 2 - 1) * decay * 0.54) + early * (ch === 0 ? 1 : -0.92);
    }
  }
  convolver.buffer = impulse;
  return convolver;
}

function triggerJianguDrum(ctx: AudioContext, dest: AudioNode, accent = 1) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(98, now);
  osc.frequency.exponentialRampToValueAtTime(34, now + 0.36);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.42 * accent, now + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.05);
  osc.connect(gain).connect(dest);
  osc.start(now);
  osc.stop(now + 1.1);

  const bufSize = Math.floor(ctx.sampleRate * 0.09);
  const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.24));
  }
  const hit = ctx.createBufferSource();
  hit.buffer = buf;
  const lp = ctx.createBiquadFilter();
  lp.type = 'bandpass';
  lp.frequency.setValueAtTime(210, now);
  const hGain = ctx.createGain();
  hGain.gain.setValueAtTime(0.22 * accent, now);
  hit.connect(lp).connect(hGain).connect(dest);
  hit.start(now);
}

function triggerRitualCymbal(ctx: AudioContext, dest: AudioNode, volume = 0.075, duration = 2.4) {
  const now = ctx.currentTime;
  const size = Math.floor(ctx.sampleRate * duration);
  const buf = ctx.createBuffer(1, size, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < size; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.72));
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const hp = ctx.createBiquadFilter();
  hp.type = 'bandpass';
  hp.frequency.setValueAtTime(3200, now);
  hp.Q.setValueAtTime(0.85, now);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.045);
  gain.gain.exponentialRampToValueAtTime(0.0002, now + duration);
  src.connect(hp).connect(gain).connect(dest);
  src.start(now);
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
  master.gain.exponentialRampToValueAtTime(0.24, now + 1.2);
  const saturator = createWarmSaturator(ctx);
  master.connect(saturator).connect(ctx.destination);

  const reverb = createHallReverb(ctx);
  const reverbBus = ctx.createGain();
  reverbBus.gain.value = 0.85;
  reverbBus.connect(reverb).connect(master);

  // Primary soundtrack (full 112kbps MP3 with automatic 48kbps lite & Web Audio fallback)
  if (bgmFadeOutTimer !== null) {
    window.clearInterval(bgmFadeOutTimer);
    bgmFadeOutTimer = null;
  }
  if (!reusableBgmAudio) {
    reusableBgmAudio = new Audio('./audio/ritual-bgm.mp3');
    reusableBgmAudio.loop = true;
    reusableBgmAudio.preload = 'auto';
    reusableBgmAudio.setAttribute('playsinline', 'true');
  }
  const bgmAudio = reusableBgmAudio;
  try {
    bgmAudio.volume = 0.04;
  } catch {
    // iOS Safari exposes read-only HTMLAudioElement.volume
  }
  let currentMode: 'full' | 'lite' | 'synth' = 'full';
  let stallTimerId: number | null = null;
  let synthTimerId: number | null = null;

  publishAudioStatus({ phase: 'loading', mode: 'full' });

  const startSynthFallback = () => {
    if (synthTimerId !== null || !ambientNodes) return;
    currentMode = 'synth';
    publishAudioStatus({ phase: 'playing', mode: 'synth' });
    triggerBronzeBell(ctx, reverbBus, 146.83, 0.08, 3.6);
    synthTimerId = window.setInterval(() => {
      if (!ambientNodes || !sharedAudioCtx) return;
      const chord = [146.83, 220.0, 293.66, 349.23];
      const f = chord[Math.floor(Math.random() * chord.length)];
      triggerBronzeBell(sharedAudioCtx, ambientNodes.reverbBus, f, 0.055, 3.4);
    }, 3200);
    if (ambientNodes) ambientNodes.synthTimerId = synthTimerId;
  };

  const switchToLite = () => {
    if (!ambientNodes || currentMode !== 'full') return;
    currentMode = 'lite';
    publishAudioStatus({ phase: 'loading', mode: 'lite' });
    bgmAudio.src = './audio/ritual-bgm-lite.mp3';
    bgmAudio.load();
    bgmAudio.play().catch(() => {
      if (ctx.state === 'running') {
        startSynthFallback();
      } else {
        publishAudioStatus({ phase: 'error', mode: 'lite' });
      }
    });
  };

  const onPlaying = () => {
    if (stallTimerId !== null) {
      window.clearTimeout(stallTimerId);
      stallTimerId = null;
    }
    if (ambientNodes) publishAudioStatus({ phase: 'playing', mode: currentMode });
  };

  const onError = () => {
    if (currentMode === 'full') {
      switchToLite();
    } else if (ctx.state === 'running') {
      startSynthFallback();
    } else {
      publishAudioStatus({ phase: 'error', mode: currentMode });
    }
  };

  bgmAudio.addEventListener('playing', onPlaying);
  bgmAudio.addEventListener('error', onError);

  if (!bgmAudio.src || !bgmAudio.src.includes('ritual-bgm')) {
    bgmAudio.src = './audio/ritual-bgm.mp3';
  }

  stallTimerId = window.setTimeout(() => {
    if (ambientNodes && bgmAudio.paused && bgmAudio.readyState < 3 && currentMode === 'full') {
      switchToLite();
    }
  }, 4500);

  bgmAudio.play().catch(() => {
    if (currentMode === 'full') {
      switchToLite();
    } else if (ctx.state === 'running') {
      startSynthFallback();
    } else {
      publishAudioStatus({ phase: 'error', mode: currentMode });
    }
  });

  const targetVol = 0.72;
  const fadeTimerId = window.setInterval(() => {
    if (!ambientNodes) {
      window.clearInterval(fadeTimerId);
      return;
    }
    try {
      const prev = bgmAudio.volume;
      if (prev < targetVol) {
        bgmAudio.volume = Math.min(targetVol, prev + 0.08);
        if (bgmAudio.volume === prev) window.clearInterval(fadeTimerId);
      } else {
        window.clearInterval(fadeTimerId);
      }
    } catch {
      window.clearInterval(fadeTimerId);
    }
  }, 90);

  // Subtle ambient Huan River wind/rain weather layer (quiet under the soundtrack)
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
  windFilter.frequency.setValueAtTime(condition === 'rain' || condition === 'storm' ? 920 : 280, now);
  windFilter.Q.setValueAtTime(condition === 'rain' ? 0.9 : 1.5, now);

  const windGain = ctx.createGain();
  windGain.gain.value = condition === 'rain' || condition === 'storm' ? 0.12 : 0.025;
  noise.connect(windFilter).connect(windGain).connect(master);
  noise.start(now);

  // Subtle weather rain droplets when local weather is rainy/stormy
  const timerId = window.setInterval(() => {
    if (!ambientNodes || !sharedAudioCtx) return;
    const c = ambientNodes.condition;
    if (c === 'rain' || c === 'storm' || c === 'snow') {
      triggerRainDrop(sharedAudioCtx, ambientNodes.reverbBus);
    }
  }, 750);

  ambientNodes = {
    bgmAudio,
    fadeTimerId,
    stallTimerId,
    synthTimerId,
    noise,
    windFilter,
    windGain,
    master,
    reverbBus,
    timerId,
    condition,
    cleanupEvents: () => {
      bgmAudio.removeEventListener('playing', onPlaying);
      bgmAudio.removeEventListener('error', onError);
    },
  };

  if (!cachedGongBuffer) {
    fetchAudioAsset(ctx, './audio/ritual-gong.mp3').then((gongBuf) => {
      if (gongBuf) cachedGongBuffer = gongBuf;
    });
  }
}

export function retryAmbientSoundscape(weather?: WeatherSnapshot | null) {
  stopAmbientSoundscape();
  startAmbientSoundscape(weather);
}

export function playRitualClimax() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const dest = ambientNodes ? ambientNodes.reverbBus : ctx.destination;
  triggerJianguDrum(ctx, ctx.destination);
  if (cachedGongBuffer) {
    const gongSrc = ctx.createBufferSource();
    gongSrc.buffer = cachedGongBuffer;
    gongSrc.playbackRate.value = 0.78;
    const gGain = ctx.createGain();
    gGain.gain.value = 0.34;
    gongSrc.connect(gGain).connect(dest);
    gongSrc.start();
  }
  triggerRitualCymbal(ctx, dest, 0.08, 2.4);
  // Ascending D-Dorian ancestral Bianzhong chimes (D3 -> A3 -> D4 -> A4)
  triggerBronzeBell(ctx, dest, 146.83, 0.14, 3.8);
  window.setTimeout(() => triggerBronzeBell(ctx, dest, 220.0, 0.13, 3.6), 170);
  window.setTimeout(() => triggerBronzeBell(ctx, dest, 293.66, 0.13, 3.5), 340);
  window.setTimeout(() => triggerBronzeBell(ctx, dest, 440.0, 0.11, 3.4), 510);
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
  publishAudioStatus({ phase: 'idle', mode: 'full' });
  if (!ambientNodes) return;
  const nodes = ambientNodes;
  ambientNodes = null;
  window.clearInterval(nodes.timerId);
  if (nodes.fadeTimerId !== null) window.clearInterval(nodes.fadeTimerId);
  if (nodes.stallTimerId !== null) window.clearTimeout(nodes.stallTimerId);
  if (nodes.synthTimerId !== null) window.clearInterval(nodes.synthTimerId);
  nodes.cleanupEvents();

  bgmFadeOutTimer = window.setInterval(() => {
    try {
      if (nodes.bgmAudio.volume > 0.08) {
        const nextVol = Math.max(0, nodes.bgmAudio.volume - 0.12);
        nodes.bgmAudio.volume = nextVol;
        if (nodes.bgmAudio.volume === nextVol) return;
      }
    } catch {
      // iOS read-only volume
    }
    if (bgmFadeOutTimer !== null) {
      window.clearInterval(bgmFadeOutTimer);
      bgmFadeOutTimer = null;
    }
    nodes.bgmAudio.pause();
    nodes.bgmAudio.currentTime = 0;
  }, 60);

  if (sharedAudioCtx) {
    const now = sharedAudioCtx.currentTime;
    try {
      nodes.master.gain.setValueAtTime(Math.max(nodes.master.gain.value, 0.001), now);
      nodes.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      setTimeout(() => {
        try {
          nodes.noise.stop();
        } catch {
          // ignore stopped node
        }
      }, 500);
    } catch {
      // ignore cleanup errors
    }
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

export async function exportMuseumPoster(params: {
  title: string;
  subtitle: string;
  footerNote: string;
  tokens: DecodedToken[];
  distanceKm: number;
  lang: LangCode;
  filename: string;
}): Promise<void> {
  const W = 1080;
  const H = 1920; // 9:16 Vertical Museum Poster
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // continue with available fonts
    }
  }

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
  ctx.fillText(`ORACLE · 殷契   |   ${{ en: 'Anyang Yinxu Archive', zh: '安阳殷墟档案', fr: 'Archives de Yinxu', de: 'Archiv von Yinxu', es: 'Archivo de Yinxu', ja: '安陽殷墟の記録', ru: 'Архив Иньсюй в Аньяне' }[params.lang]}`, W / 2, 130);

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
    const rx = cx - boxSize / 2;
    const ry = cy - boxSize / 2;
    const r = 22;
    ctx.beginPath();
    ctx.moveTo(rx + r, ry);
    ctx.arcTo(rx + boxSize, ry, rx + boxSize, ry + boxSize, r);
    ctx.arcTo(rx + boxSize, ry + boxSize, rx, ry + boxSize, r);
    ctx.arcTo(rx, ry + boxSize, rx, ry, r);
    ctx.arcTo(rx, ry, rx + boxSize, ry, r);
    ctx.closePath();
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

  await saveCanvasImage(canvas, params.filename, 'image/png');
}
