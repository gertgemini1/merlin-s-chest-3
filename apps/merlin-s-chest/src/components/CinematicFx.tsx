import { AnimatePresence, motion } from 'framer-motion';
import { useMemo } from 'react';
import { FxImage } from '../game/scenes';
import type { Fx, Game } from '../game/useGame';

const SIZE: Record<Fx['kind'], number> = {
  slash: 340, fire: 360, lightning: 420, arcane: 440, claw: 340, shield: 300, heal: 300, insight: 260,
};
const SPARK: Record<Fx['kind'], string> = {
  slash: '#ffd2a8', fire: '#ffb347', lightning: '#9ffaff', arcane: '#c79bff', claw: '#ff5a6a', shield: '#9cd2ff', heal: '#8affc1', insight: '#00f0ff',
};

function center(at: Fx['at']) {
  const el = typeof document !== 'undefined' ? document.getElementById(at === 'enemy' ? 'mc-enemy-portrait' : 'mc-player-portrait') : null;
  if (!el) return { x: window.innerWidth / 2, y: at === 'enemy' ? window.innerHeight * 0.18 : window.innerHeight * 0.82 };
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/** Painted impact effects, travelling bolts and spark bursts over the whole screen. */
export function CinematicFx({ items }: { items: Fx[] }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <AnimatePresence>{items.map(f => <Impact key={f.id} fx={f} />)}</AnimatePresence>
    </div>
  );
}

function Impact({ fx }: { fx: Fx }) {
  const pos = useMemo(() => center(fx.at), [fx.at]);
  const size = SIZE[fx.kind];
  const travels = fx.kind === 'fire' || fx.kind === 'arcane';
  const sparks = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ a: (i / 16) * Math.PI * 2 + Math.random() * 0.4, d: 80 + Math.random() * 140 })), []);
  return (
    <motion.div className="absolute" style={{ left: pos.x, top: pos.y }} exit={{ opacity: 0 }}>
      {travels && fx.at === 'enemy' && (
        <motion.div
          className="absolute h-24 w-24 -ml-12 -mt-12 rounded-full"
          style={{ background: `radial-gradient(circle, #fff 0%, ${SPARK[fx.kind]} 35%, transparent 70%)`, filter: 'blur(2px)' }}
          initial={{ y: window.innerHeight * 0.6, scale: 0.4, opacity: 0 }}
          animate={{ y: 0, scale: [0.4, 1, 1.4], opacity: [0, 1, 0] }}
          transition={{ duration: 0.4, ease: 'easeIn' }}
        />
      )}
      <motion.div
        className="absolute"
        style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
        initial={{ scale: 0.3, opacity: 0, rotate: fx.kind === 'slash' || fx.kind === 'claw' ? -25 : 0 }}
        animate={{ scale: [0.3, 1.15, 1.3], opacity: [0, 1, 0], rotate: fx.kind === 'arcane' ? 90 : 0 }}
        transition={{ duration: 1.1, delay: travels && fx.at === 'enemy' ? 0.3 : 0, ease: 'easeOut' }}
      >
        <FxImage kind={fx.kind} />
      </motion.div>
      {sparks.map((s, i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{ background: SPARK[fx.kind], boxShadow: `0 0 10px 2px ${SPARK[fx.kind]}` }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: Math.cos(s.a) * s.d, y: Math.sin(s.a) * s.d + 30, opacity: [0, 1, 0], scale: [1, 1.4, 0.2] }}
          transition={{ duration: 0.9, delay: (travels && fx.at === 'enemy' ? 0.3 : 0.05) + i * 0.01, ease: 'easeOut' }}
        />
      ))}
    </motion.div>
  );
}

const FLASH: Record<Game['flash']['color'], string> = {
  white: 'radial-gradient(circle, rgba(255,255,255,.55), rgba(255,255,255,0) 70%)',
  red: 'radial-gradient(circle, transparent 35%, rgba(230,57,70,.55) 100%)',
  cyan: 'radial-gradient(circle, rgba(0,240,255,.35), transparent 70%)',
  green: 'radial-gradient(circle, transparent 40%, rgba(60,220,140,.35) 100%)',
};

export function ScreenFlash({ flash }: { flash: Game['flash'] }) {
  if (!flash.key) return null;
  return (
    <motion.div
      key={flash.key}
      className="pointer-events-none fixed inset-0 z-30"
      style={{ background: FLASH[flash.color] }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 0.6 }}
    />
  );
}
