import { useEffect } from 'react';
import { play, unlockAudio } from '../game/sfx';
import { resumeMusic } from '../game/music';

const scriptSet = (root: ParentNode) =>
  new Set(
    Array.from(root.querySelectorAll<HTMLScriptElement | HTMLLinkElement>('script[src], link[rel="modulepreload"]'))
      .map(el => new URL(el.getAttribute('src') ?? el.getAttribute('href') ?? '', location.origin).pathname)
      .filter(p => p.endsWith('.js')),
  );

/** Reloads onto the newest published version whenever the game starts or comes back into view. */
async function checkForUpdate() {
  try {
    const res = await fetch(`/?_v=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const fresh = scriptSet(new DOMParser().parseFromString(await res.text(), 'text/html'));
    const current = scriptSet(document);
    if (!fresh.size || !current.size) return;
    const changed = [...fresh].some(p => !current.has(p));
    const sig = [...fresh].sort().join('|');
    if (changed && sessionStorage.getItem('mc-reloaded-for') !== sig) {
      sessionStorage.setItem('mc-reloaded-for', sig);
      location.reload();
    }
  } catch {
    /* offline: keep playing the version we have */
  }
}

function enterFullscreen() {
  const el = document.documentElement;
  if (document.fullscreenElement || !el.requestFullscreen) return;
  void el.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
}

/** App-wide startup: fullscreen and sound on the first tap, click sounds, and update checks. */
export function AppBoot() {
  useEffect(() => {
    void checkForUpdate();
    const onVisible = () => { if (document.visibilityState === 'visible') void checkForUpdate(); };
    document.addEventListener('visibilitychange', onVisible);

    const first = () => { unlockAudio(); resumeMusic(); enterFullscreen(); };
    window.addEventListener('pointerdown', first, { once: true });
    window.addEventListener('keydown', first, { once: true });

    const onClick = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement | null)?.closest('button');
      if (btn && !btn.disabled && !btn.closest('[data-card]')) play('click', { volume: 0.8 });
    };
    window.addEventListener('pointerdown', onClick);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pointerdown', first);
      window.removeEventListener('keydown', first);
      window.removeEventListener('pointerdown', onClick);
    };
  }, []);
  return null;
}
