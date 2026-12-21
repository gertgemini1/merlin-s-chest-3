import { useMemo } from 'react';

/** Cinematic title layers: volumetric light shafts, rolling fog, rising embers, a halo flare and a distant lightning flicker. */
export function TitleFx() {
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
      <div className="mc-lightning" />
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
