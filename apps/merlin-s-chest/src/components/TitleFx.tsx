import { useEffect, useMemo, useRef } from 'react';
import { play, startAmbient, stopAmbient } from '../game/sfx';

/** Cinematic title layers: volumetric light shafts, rolling fog, rising embers, a halo flare and a distant lightning flicker. */
/** Fires a lightning flash and its thunder together, every 8–15 seconds. */
function useStorm() {
  const bolt = useRef<HTMLDivElement>(null);
  useEffect(() => {
    startAmbient();
    let timer: ReturnType<typeof setTimeout>;
    const strike = () => {
      const near = Math.random() < 0.6;
      bolt.current?.animate(
        [{ opacity: 0 }, { opacity: near ? 0.95 : 0.55, offset: 0.04 }, { opacity: 0.1, offset: 0.12 }, { opacity: near ? 0.75 : 0.4, offset: 0.2 }, { opacity: 0.25, offset: 0.35 }, { opacity: 0 }],
        { duration: 900, easing: 'ease-out' },
      );
      play(near ? 'thunder' : 'thunder_far', { volume: near ? 1 : 0.8 });
      timer = setTimeout(strike, 8000 + Math.random() * 7000);
    };
    timer = setTimeout(strike, 3500);
    return () => { clearTimeout(timer); stopAmbient(); };
  }, []);
  return bolt;
}

export function TitleFx() {
  const bolt = useStorm();
  const embers = useMemo(
    () =>
      Array.from({ length: 38 }, (_, i) => ({
        left: Math.random() * 100,
        size: 1.5 + Math.random() * 3.5,
        dur: 7 + Math.random() * 10,
        delay: -Math.random() * 16,
        dx: (Math.random() - 0.5) * 160,
        hot: i % 4 !== 0,
      })),
    [],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="mc-rays" />
      <div className="mc-flare" />
      <div className="mc-fog mc-fog-a" />
      <div className="mc-fog mc-fog-b" />
      <div ref={bolt} className="mc-lightning" />
      {embers.map((e, i) => (
        <span
          key={i}
          className={e.hot ? 'mc-ember' : 'mc-ember mc-ember-cool'}
          style={{
            left: `${e.left}%`,
            width: e.size,
            height: e.size,
            animationDuration: `${e.dur}s`,
            animationDelay: `${e.delay}s`,
            ['--dx' as string]: `${e.dx}px`,
          }}
        />
      ))}
      <div className="mc-grain" />
      <div className="mc-letterbox" />
    </div>
  );
}
