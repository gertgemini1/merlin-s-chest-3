import { AnimatePresence, motion } from 'framer-motion';
import type { GameApi } from '../game/useGame';
import { ENEMY_ART } from '../game/portraits';

const U = (p: string) => `https://images.fillout.com/962167/5uyzbycpj7/generated-images/${p}.jpg`;

/** Full-body cinematic art: [fresh, wounded, near defeat]. Missing stages reuse the last one. */
const PLAYER = [U('4m6X9mMWavb1BFcm98Bkbv/img_gz_nrhiiDMPclhgE'), U('4X2o6KiaMPq5hwNtpQwqaw/img_XR44OvkY9JxRh_ur'), U('k13cnUAY7XUtM4og3v1U3G/img_8qdQQC8n5v--Gm5A')];
const FOES: Record<string, string[]> = {
  skeleton: [U('nn1q5HYasJ93NEqcC9Z9eS/img_H2znbq4uAI0NKjs2'), U('nveedrwWNZTLZs1D4sGNqB/img_l3PkRN4dV5UGPhde')],
  ratswarm: [U('gJK73mHYsNHtGwvDJWYRGZ/img_625JqV-J1otafnWt')],
  graverobber: [U('tCdKp6kfoRah6D6MbteRBz/img_DeDDfsIpUL6Vv8g9')],
  banshee: [U('uE7hN8UjzqNH4E5G8EPzWa/img_mmVW-Mhe_g66y3qY'), U('rWckAPckfwAktiUAaQko9e/img_5oF5tMQGOMIAp-3q'), U('nrCviBSUxsSbpbSiDBmobE/img_LQgxW8yOVxwHda3c')],
  plaguebearer: [U('31ttJTHUAJyvT4cXkPMCJu/img_NefYjXCTXfbYyn8Q')],
};

const stageOf = (hp: number, max: number) => (hp / max > 0.6 ? 0 : hp / max > 0.3 ? 1 : 2);

/** Desktop only: large figures of the foe (left) and the apprentice (right) that wear down as the fight goes on. */
export function BattleFigures({ api }: { api: GameApi }) {
  const { g } = api;
  const id = g.route[g.encounter];
  const foeArt = FOES[id];
  const fallback = ENEMY_ART[id];
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block">
      <Figure side="left" hp={g.enemy.hp} max={g.enemy.maxHp} art={foeArt ?? (fallback ? [fallback] : [])} masked={!foeArt} />
      <Figure side="right" hp={g.player.hp} max={g.player.maxHp} art={PLAYER} flip />
    </div>
  );
}

function Figure({ side, hp, max, art, flip, masked }: { side: 'left' | 'right'; hp: number; max: number; art: string[]; flip?: boolean; masked?: boolean }) {
  if (!art.length) return null;
  const stage = stageOf(hp, max);
  const src = art[Math.min(stage, art.length - 1)];
  const hurt = 1 - hp / max;
  return (
    <motion.div
      className="absolute top-[16%] aspect-square h-[36vh]"
      style={{ [side]: '4vw', scaleX: flip ? -1 : 1 }}
      animate={{ y: stage === 2 ? [0, 6, 0] : [0, -4, 0], rotate: stage === 2 ? (side === 'left' ? -2 : 2) : 0 }}
      transition={{ y: { duration: stage === 2 ? 2.2 : 4, repeat: Infinity, ease: 'easeInOut' }, rotate: { duration: 1 } }}
    >
      <AnimatePresence>
        <motion.img
          key={src}
          src={src}
          alt=""
          draggable={false}
          initial={{ opacity: 0 }}
          animate={{ opacity: hp <= 0 ? 0.15 : 0.95 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 h-full w-full object-contain mix-blend-lighten"
          style={{
            filter: `saturate(${1 - hurt * 0.5}) brightness(${1 - hurt * 0.25}) drop-shadow(0 0 ${hurt * 30}px rgba(170,20,20,${hurt * 0.6}))`,
            maskImage: masked ? 'radial-gradient(circle, black 45%, transparent 70%)' : 'radial-gradient(ellipse 60% 62% at center, black 70%, transparent 100%)',
            WebkitMaskImage: masked ? 'radial-gradient(circle, black 45%, transparent 70%)' : 'radial-gradient(ellipse 60% 62% at center, black 70%, transparent 100%)',
          }}
        />
      </AnimatePresence>
      <motion.div key={hp} className="absolute inset-0 rounded-full bg-red-700/40 blur-2xl" initial={{ opacity: hp < max ? 0.8 : 0 }} animate={{ opacity: 0 }} transition={{ duration: 0.6 }} />
    </motion.div>
  );
}
