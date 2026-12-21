import { duckMusic } from './music';

/** Story narrator using the device's best deep, British storytelling voice. */
const NARRATOR_KEY = 'mc-narrator-off';
export const isNarratorOff = () => typeof localStorage !== 'undefined' && localStorage.getItem(NARRATOR_KEY) === '1';
export const setNarratorOff = (off: boolean) => {
  localStorage.setItem(NARRATOR_KEY, off ? '1' : '0');
  if (off) stopNarration();
};

const PREFERRED = [/daniel/i, /arthur/i, /george/i, /ryan/i, /oliver/i, /google uk english male/i, /en-gb.*male/i, /thomas/i, /male/i];

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  const gb = voices.filter(v => /en[-_]GB/i.test(v.lang));
  for (const re of PREFERRED) {
    const v = gb.find(x => re.test(x.name)) ?? voices.find(x => /^en/i.test(x.lang) && re.test(x.name));
    if (v) return v;
  }
  return gb[0] ?? voices.find(v => /^en/i.test(v.lang));
}

export const canNarrate = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/** Reads text aloud slowly and low, like a tale told by the fire. Resolves when finished. */
export function narrate(text: string): Promise<void> {
  if (!canNarrate() || isNarratorOff()) return Promise.resolve();
  return new Promise(resolve => {
    const u = new SpeechSynthesisUtterance(text.replace(/—/g, ', '));
    const voice = pickVoice();
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
    u.rate = 0.84;
    u.pitch = 0.72;
    u.volume = 1;
    duckMusic(true);
    const end = () => { duckMusic(false); resolve(); };
    u.onend = end;
    u.onerror = end;
    window.speechSynthesis.speak(u);
  });
}

export function stopNarration() {
  if (!canNarrate()) return;
  window.speechSynthesis.cancel();
  duckMusic(false);
}
