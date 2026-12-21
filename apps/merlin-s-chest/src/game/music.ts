/** Background music: one looping track per mood, crossfaded as the game moves between scenes. */
export type Mood = 'title' | 'story' | 'act1' | 'act2' | 'act3' | 'boss' | 'spoils' | 'defeat' | 'finale';

const m = (f: string) => `/music/${f}.mp3`;
/** Free-licensed tracks from OpenGameArt.org. Moods with several tracks alternate between battles. */
export const TRACKS: Record<Mood, string[]> = {
  title: [m('isle-of-avalon')],
  story: [m('medieval-exploration')],
  act1: [m('dark-forest-theme'), m('medieval-battle')],
  act2: [m('dungeon-ambience'), m('death-waltz')],
  act3: [m('dark-bishop'), m('medieval-battle')],
  boss: [m('the-final-battle')],
  spoils: [m('medieval-rejoicing')],
  defeat: [m('medieval-defeat-theme')],
  finale: [m('fantasy-lament-for-a-warriors-soul')],
};

const MUSIC_KEY = 'mc-music-off';
const VOLUME = 0.45;
let current: { mood: string; el: HTMLAudioElement } | null = null;
let ducked = false;
let wanted: { mood: Mood; pick: number } | null = null;

export const isMusicOff = () => typeof localStorage !== 'undefined' && localStorage.getItem(MUSIC_KEY) === '1';
const target = () => (isMusicOff() ? 0 : ducked ? VOLUME * 0.35 : VOLUME);

function fade(el: HTMLAudioElement, to: number, ms: number, done?: () => void) {
  const from = el.volume;
  const start = performance.now();
  const tick = (now: number) => {
    const k = Math.min(1, (now - start) / ms);
    el.volume = Math.min(1, Math.max(0, from + (to - from) * k));
    if (k < 1) requestAnimationFrame(tick);
    else done?.();
  };
  requestAnimationFrame(tick);
}

export function playMood(mood: Mood, pick = 0) {
  wanted = { mood, pick };
  const list = TRACKS[mood];
  const src = list[pick % list.length];
  if (current?.mood === src || typeof window === 'undefined') return;
  const old = current;
  current = null;
  if (old) fade(old.el, 0, 2000, () => old.el.pause());
  const el = new Audio(src);
  el.loop = true;
  el.volume = 0;
  current = { mood: src, el };
  void el.play().then(() => fade(el, target(), 2500)).catch(() => { current = null; });
}

/** Called after the first tap, when browsers start allowing audio. */
export function resumeMusic() {
  if (wanted && !current) playMood(wanted.mood, wanted.pick);
}

export function duckMusic(on: boolean) {
  ducked = on;
  if (current) fade(current.el, target(), 600);
}

export function setMusicOff(off: boolean) {
  localStorage.setItem(MUSIC_KEY, off ? '1' : '0');
  if (current) fade(current.el, target(), 500);
  else if (!off) resumeMusic();
}
