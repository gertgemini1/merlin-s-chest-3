/** Game sound engine: 32 kHz studio samples played through the Web Audio API. */
export type Sfx =
  | 'thunder' | 'thunder_far' | 'wind' | 'shuffle' | 'draw' | 'play' | 'slash' | 'fire' | 'burn' | 'lightning'
  | 'arcane' | 'claw' | 'shield' | 'block' | 'heal' | 'insight' | 'page' | 'hit' | 'hit_heavy' | 'curse'
  | 'battle' | 'endturn' | 'defeat' | 'victory' | 'reward' | 'click';

const VOLUME: Partial<Record<Sfx, number>> = { draw: 0.45, click: 0.5, page: 0.6, wind: 0.35, burn: 0.7, block: 0.7 };
const MUTE_KEY = 'mc-muted';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
const buffers = new Map<Sfx, Promise<AudioBuffer | null>>();
let ambient: AudioBufferSourceNode | null = null;
let wantAmbient = false;

export const isMuted = () => typeof localStorage !== 'undefined' && localStorage.getItem(MUTE_KEY) === '1';

function audio() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    try { ctx = new Ctor({ sampleRate: 32000 }); } catch { ctx = new Ctor(); }
    master = ctx.createGain();
    master.gain.value = isMuted() ? 0 : 0.9;
    master.connect(ctx.destination);
  }
  return ctx;
}

function load(name: Sfx) {
  let p = buffers.get(name);
  if (!p) {
    const c = audio();
    p = c
      ? fetch(`/sfx/${name}.wav`).then(r => r.arrayBuffer()).then(b => c.decodeAudioData(b)).catch(() => null)
      : Promise.resolve(null);
    buffers.set(name, p);
  }
  return p;
}

/** Play a sound. `vary` slightly detunes it so repeats don't sound identical. */
export function play(name: Sfx, opts: { volume?: number; vary?: boolean; delay?: number } = {}) {
  const c = audio();
  if (!c || !master || isMuted()) return;
  void load(name).then(buf => {
    if (!buf || !master) return;
    const src = c.createBufferSource();
    src.buffer = buf;
    if (opts.vary !== false) src.playbackRate.value = 0.94 + Math.random() * 0.12;
    const g = c.createGain();
    g.gain.value = (opts.volume ?? 1) * (VOLUME[name] ?? 1);
    src.connect(g).connect(master);
    src.start(c.currentTime + (opts.delay ?? 0));
  });
}

/** Browsers only allow sound after a tap: resume audio and warm the cache on first interaction. */
export function unlockAudio() {
  const c = audio();
  if (!c) return;
  if (c.state === 'suspended') void c.resume();
  (['shuffle', 'draw', 'play', 'slash', 'hit', 'thunder', 'click'] as Sfx[]).forEach(load);
  if (wantAmbient) startAmbient();
}

export function startAmbient() {
  wantAmbient = true;
  const c = audio();
  if (!c || !master || ambient || c.state !== 'running') return;
  void load('wind').then(buf => {
    if (!buf || !master || ambient || !wantAmbient) return;
    const src = c.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const g = c.createGain();
    g.gain.setValueAtTime(0, c.currentTime);
    g.gain.linearRampToValueAtTime(VOLUME.wind ?? 0.35, c.currentTime + 2.5);
    src.connect(g).connect(master);
    src.start();
    ambient = src;
  });
}

export function stopAmbient() {
  wantAmbient = false;
  try { ambient?.stop(); } catch { /* already stopped */ }
  ambient = null;
}

export function setMuted(m: boolean) {
  localStorage.setItem(MUTE_KEY, m ? '1' : '0');
  const c = audio();
  if (c && master) master.gain.setTargetAtTime(m ? 0 : 0.9, c.currentTime, 0.05);
}
