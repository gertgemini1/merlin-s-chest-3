import { useMemo } from 'react';
import type { CSSProperties } from 'react';

export function Dust({ count = 36 }: { count?: number }) {
  const motes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.6,
        dur: 14 + Math.random() * 22,
        delay: -Math.random() * 30,
        dx: (Math.random() - 0.5) * 140,
        o: 0.25 + Math.random() * 0.55,
        cyan: i % 4 === 0,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {motes.map((m, i) => (
        <span
          key={i}
          className={m.cyan ? 'mc-dust cyan' : 'mc-dust'}
          style={{
            left: `${m.left}%`, width: m.size, height: m.size,
            animationDuration: `${m.dur}s`, animationDelay: `${m.delay}s`,
            '--dx': `${m.dx}px`, '--o': m.o,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
