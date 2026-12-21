import { AnimatePresence, motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@project/components/lib/utils';
import { FlameIcon, ShieldIcon } from '../game/art';
import type { Fighter, Floater } from '../game/useGame';

const FLOAT_COLOR: Record<Floater['kind'], string> = {
  dmg: 'text-destructive',
  heal: 'text-emerald-300',
  block: 'text-sky-300',
  burn: 'text-orange-400',
  status: 'text-accent',
};

export function Floaters({ items }: { items: Floater[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
      <AnimatePresence>
        {items.map(f => (
          <motion.div
            key={f.id}
            className={cn('absolute font-display font-black text-3xl md:text-4xl whitespace-nowrap', FLOAT_COLOR[f.kind])}
            style={{ textShadow: '0 2px 0 #000, 0 0 14px currentColor', x: ((f.id * 37) % 60) - 30 }}
            initial={{ y: 10, opacity: 0, scale: 0.5 }}
            animate={{ y: -70, opacity: [0, 1, 1, 0], scale: [0.5, 1.25, 1, 1] }}
            transition={{ duration: 1.3, ease: 'easeOut' }}
          >
            {f.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function Bars({ f, align = 'left' }: { f: Fighter; align?: 'left' | 'center' }) {
  const hpPct = (f.hp / f.maxHp) * 100;
  const shieldPct = Math.min(100, (f.block / (f.maxHp * 0.5)) * 100);
  return (
    <div className="w-full space-y-1">
      <div className="mc-bar">
        <div className="mc-bar-fill mc-bar-ghost" style={{ width: `${hpPct}%` }} />
        <div className="mc-bar-fill mc-bar-hp" style={{ width: `${hpPct}%` }} />
        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white" style={{ textShadow: '0 1px 2px #000' }}>
          {f.hp} / {f.maxHp}
        </div>
      </div>
      <div className="mc-bar !h-1.5"><div className="mc-bar-fill mc-bar-shield" style={{ width: `${shieldPct}%` }} /></div>
      <div className={cn('flex gap-1.5 flex-wrap min-h-[22px]', align === 'center' && 'justify-center')}>
        <AnimatePresence>
          {f.block > 0 && <Chip key="b" icon={<ShieldIcon />} className="bg-secondary/30 text-sky-200 border-secondary">{f.block}</Chip>}
          {f.burn > 0 && <Chip key="u" icon={<FlameIcon />} className="bg-orange-900/40 text-orange-300 border-orange-500/60">Burn {f.burn}</Chip>}
          {f.strength > 0 && <Chip key="st" icon={<span>⚔</span>} className="bg-red-900/40 text-red-300 border-red-500/60">Str {f.strength}</Chip>}
          {f.weak > 0 && <Chip key="w" icon={<span>↓</span>} className="bg-violet-900/40 text-violet-300 border-violet-500/60">Weak {f.weak}</Chip>}
          {f.vuln > 0 && <Chip key="v" icon={<span>✕</span>} className="bg-amber-900/40 text-amber-300 border-amber-500/60">Vuln {f.vuln}</Chip>}
          {f.thorns > 0 && <Chip key="t" icon={<span>✶</span>} className="bg-emerald-900/40 text-emerald-300 border-emerald-500/60">Thorns {f.thorns}</Chip>}
          {f.regen > 0 && <Chip key="r" icon={<span>✚</span>} className="bg-emerald-900/40 text-emerald-200 border-emerald-400/60">Regen {f.regen}</Chip>}
          {f.stun && <Chip key="s" icon={<span>✦</span>} className="bg-accent/15 text-accent border-accent/60">Stunned</Chip>}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Chip({ icon, children, className }: { icon: ReactNode; children: ReactNode; className?: string }) {
  return (
    <motion.span
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-bold [&_svg]:h-3 [&_svg]:w-3', className)}
    >
      {icon}
      {children}
    </motion.span>
  );
}
