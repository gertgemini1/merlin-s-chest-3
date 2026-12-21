import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Relic } from './Relic';
import type { Chapter } from '../game/lore';
import { SceneImage } from '../game/scenes';
import { isNarratorOff, narrate, stopNarration } from '../game/narrator';

/** A letterboxed, slowly zooming painted scene with the chapter text revealed line by line. */
export function StoryScreen({ chapter, onContinue }: { chapter: Chapter; onContinue: () => void }) {
  const [shown, setShown] = useState(1);
  const all = shown >= chapter.paragraphs.length;

  useEffect(() => {
    setShown(1);
  }, [chapter]);
  const [skipped, setSkipped] = useState(false);
  useEffect(() => { setSkipped(false); }, [chapter]);
  useEffect(() => () => stopNarration(), []);
  useEffect(() => {
    if (skipped || shown > chapter.paragraphs.length) return;
    if (isNarratorOff()) {
      if (all) return;
      const t = setTimeout(() => setShown(s => s + 1), 2600);
      return () => clearTimeout(t);
    }
    let live = true;
    const t = setTimeout(() => {
      void narrate(chapter.paragraphs[shown - 1]).then(() => { if (live) setTimeout(() => live && setShown(s => Math.min(s + 1, chapter.paragraphs.length + 1)), 500); });
    }, shown === 1 ? 900 : 0);
    return () => { live = false; clearTimeout(t); stopNarration(); };
  }, [shown, chapter, skipped]);

  return (
    <div className="relative z-10 flex h-[100dvh] flex-col overflow-hidden bg-black">
      <motion.div className="absolute inset-0" initial={{ scale: 1.18, opacity: 0 }} animate={{ scale: 1.02, opacity: 1 }} transition={{ duration: 18, ease: 'linear', opacity: { duration: 1.5 } }}>
        <SceneImage scene={chapter.scene} />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.8))]" />
      <motion.div className="absolute inset-x-0 top-0 h-[7vh] bg-black" initial={{ y: '-100%' }} animate={{ y: 0 }} transition={{ duration: 0.8 }} />
      <motion.div className="absolute inset-x-0 bottom-0 h-[7vh] bg-black" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.8 }} />

      <div className="relative flex flex-1 items-center px-6 py-[9vh] sm:px-16">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0, letterSpacing: '0.8em' }} animate={{ opacity: 1, letterSpacing: '0.4em' }} transition={{ duration: 1.4 }} className="font-display text-xs uppercase text-accent sm:text-sm">
            {chapter.kicker}
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1.2, delay: 0.3 }} className="mt-2 font-deco text-4xl font-black mc-gold-text sm:text-6xl">
            {chapter.title}
          </motion.h2>
          <div className="mt-6 max-h-[48vh] space-y-4 overflow-y-auto pr-2 font-story text-lg leading-relaxed text-foreground/90 sm:text-xl">
            {chapter.paragraphs.slice(0, shown).map((p, i) => (
              <motion.p key={i} initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1 }} style={{ textShadow: '0 2px 8px #000' }}>
                {p}
              </motion.p>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            {all ? (
              <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => { stopNarration(); onContinue(); }} className="mc-btn flex items-center gap-2 px-8 py-3 text-lg">
                Continue <Relic name="key" className="h-5 w-5" />
              </motion.button>
            ) : (
              <button onClick={() => { setSkipped(true); stopNarration(); setShown(chapter.paragraphs.length); }} className="mc-btn-ghost flex items-center gap-2 px-5 py-2.5">
                <Relic name="hourglass" className="h-5 w-5" /> Reveal all
              </button>
            )}
            {!all && <button onClick={onContinue} className="px-3 font-display text-xs uppercase tracking-[0.2em] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">Skip</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
