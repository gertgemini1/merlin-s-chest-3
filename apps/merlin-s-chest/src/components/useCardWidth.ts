import { useEffect, useState } from 'react';

/** Card width in px, sized so the whole board fits one desktop screen. */
export function useCardWidth() {
  const [size, setSize] = useState({ w: 1280, h: 800 });
  useEffect(() => {
    const on = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const cw = Math.round(Math.max(72, Math.min(size.w * 0.11, size.h * 0.15, 150)));
  return { cw, ...size };
}
