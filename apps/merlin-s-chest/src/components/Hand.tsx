import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { CARDS } from '../game/data';
import type { CardInst } from '../game/useGame';
import { GameCard } from './GameCard';

interface Props {
  hand: CardInst[];
  energy: number;
  locked: boolean;
  exitMode: 'play' | 'discard';
  cw: number;
  vw: number;
  onPlay: (uid: string) => Promise<'ok' | 'energy' | 'busy'>;
}

export function Hand({ hand, energy, locked, exitMode, cw, vw, onPlay }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const n = hand.length;
  const maxSpan = Math.min(vw * 0.5, cw * 6);
  const step = n > 1 ? Math.min(cw * 0.78, maxSpan / (n - 1)) : 0;
  const spread = Math.min(7, 36 / Math.max(n, 1));

  const tryPlay = async (uid: string) => {
    const r = await onPlay(uid);
    if (r === 'energy') toast('Not enough energy', { description: 'Your mana orbs are spent for this turn.' });
  };

  return (
    <div className="relative mx-auto w-full" style={{ height: cw * 1.4 }}>
      <AnimatePresence custom={exitMode}>
        {hand.map((c, i) => {
          const off = i - (n - 1) / 2;
          const isHover = hovered === c.uid;
          return (
            <motion.div
              key={c.uid}
              custom={exitMode}
              className="absolute bottom-0 left-1/2"
              style={{ width: cw, marginLeft: -cw / 2, zIndex: isHover ? 60 : 10 + i, transformOrigin: '50% 140%' }}
              initial={{ x: -vw * 0.42, y: cw * 0.4, rotate: -20, rotateY: 90, opacity: 0 }}
              animate={{
                x: off * step,
                y: isHover ? -cw * 0.55 : Math.abs(off) ** 2 * 2.6 + cw * 0.12,
                rotate: isHover ? 0 : off * spread,
                rotateY: 0,
                scale: isHover ? 1.32 : 1,
                opacity: 1,
              }}
              variants={{
                exit: (mode: 'play' | 'discard') =>
                  mode === 'play'
                    ? { y: -cw * 1.9, scale: 0.85, opacity: 0, rotate: 0, transition: { duration: 0.28 } }
                    : { x: vw * 0.42, y: cw * 0.4, rotate: 40, scale: 0.5, opacity: 0, transition: { duration: 0.4 } },
              }}
              exit="exit"
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onHoverStart={() => setHovered(c.uid)}
              onHoverEnd={() => setHovered(h => (h === c.uid ? null : h))}
            >
              <DraggableCard
                cw={cw}
                playable={!locked && CARDS[c.id].cost <= energy}
                glow={isHover}
                id={c.id}
                onPlay={() => tryPlay(c.uid)}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

function DraggableCard({ id, cw, playable, glow, onPlay }: { id: CardInst['id']; cw: number; playable: boolean; glow: boolean; onPlay: () => void }) {
  const dragged = useRef(false);
  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragElastic={0.6}
      whileDrag={{ scale: 1.05, zIndex: 80 }}
      onDragStart={() => { dragged.current = true; }}
      onDragEnd={(_, info) => {
        if (info.offset.y < -cw * 0.9) onPlay();
        setTimeout(() => { dragged.current = false; }, 50);
      }}
      onClick={() => { if (!dragged.current) onPlay(); }}
      className="cursor-grab active:cursor-grabbing"
      style={{ filter: glow ? 'drop-shadow(0 20px 24px rgba(0,0,0,.7))' : undefined }}
    >
      <GameCard def={CARDS[id]} dim={!playable} glow={glow && playable} />
    </motion.div>
  );
}
