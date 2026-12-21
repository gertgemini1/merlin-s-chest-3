import { motion } from 'framer-motion';
import { useState } from 'react';
import { Layers, Mail, Sparkles, Swords } from 'lucide-react';
import { loginWithRedirect } from 'zitejs/auth';
import { SceneImage, ENCOUNTER_SCENE } from '../game/scenes';
import { DEFEAT } from '../game/lore';
import { cn } from '@project/components/lib/utils';
import { CARDS, RARITY_LABEL, type CardId } from '../game/data';
import { ENEMIES } from '../game/enemies';
import { ChestArt, EnemyPortrait } from '../game/portraits';
import type { Game } from '../game/useGame';
import { GameCard } from './GameCard';
import { RulesDialog } from './RulesDialog';

export interface TitleSave { encounter: number; health: number; runsWon: number; runsPlayed: number; runInProgress: boolean }

export function TitleScreen({ onStart, onResume, signedIn, name, save, loadingSave }: {
  onStart: () => void; onResume: () => void; signedIn: boolean; name?: string; save: TitleSave | null; loadingSave: boolean;
}) {
  const [rules, setRules] = useState(false);
  const canResume = Boolean(save?.runInProgress);
  return (
    <div className="relative z-10 h-[100dvh] overflow-hidden">
      <motion.div className="absolute inset-0" initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1.03, opacity: 1 }} transition={{ duration: 22, ease: 'linear', opacity: { duration: 2 } }}>
        <SceneImage scene="title" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85))]" />
      <div className="relative flex h-full flex-col items-center justify-center gap-4 overflow-y-auto px-6 py-14 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }} className="mc-float h-32 w-32 sm:h-44 sm:w-44 drop-shadow-[0_0_40px_rgba(0,240,255,0.5)]">
          <ChestArt />
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.3, duration: 1.2 }} className="font-display text-5xl font-black tracking-wide mc-gold-text sm:text-7xl">
          Merlin's Chest
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="max-w-lg text-lg text-foreground/80" style={{ textShadow: '0 2px 8px #000' }}>
          The old wizard is dead. Three ruined guardians stand between you and the chest he left behind. Reach it first.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="flex flex-wrap justify-center gap-3">
          {canResume && save && (
            <button onClick={onResume} className="mc-btn px-8 py-3 text-lg">Continue · Fight {save.encounter + 1} of 9</button>
          )}
          <button onClick={onStart} className={canResume ? 'mc-btn-ghost px-8 py-3 text-lg' : 'mc-btn px-10 py-3 text-lg'}>
            {canResume ? 'New Run' : 'Begin Run'}
          </button>
          <button onClick={() => setRules(true)} className="mc-btn-ghost px-6 py-3">How to Play</button>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
          {signedIn ? (
            <div className="mc-panel px-5 py-3 text-sm">
              <span className="text-accent">✦</span> Signed in{name ? ` as ${name}` : ''}. Progress saves automatically.
              {loadingSave ? <span className="ml-2 text-muted-foreground">Loading your save…</span> : save ? (
                <span className="ml-2 text-muted-foreground">Runs won {save.runsWon} of {save.runsPlayed}.</span>
              ) : null}
            </div>
          ) : (
            <div className="mc-panel flex flex-col items-center gap-3 px-6 py-4 sm:flex-row">
              <div className="text-left text-sm">
                <div className="font-display font-bold text-primary">Save your progress</div>
                <div className="text-muted-foreground">Sign in with your email to keep your deck and resume between visits.</div>
              </div>
              <button onClick={() => loginWithRedirect()} className="mc-btn flex shrink-0 items-center gap-2 px-5 py-2 text-sm">
                <Mail className="h-4 w-4" /> Sign in with email
              </button>
            </div>
          )}
        </motion.div>
        <div className="flex flex-wrap justify-center gap-6 pt-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5"><Swords className="h-4 w-4 text-destructive" />3 acts · 9 fights · 33 foes</span>
          <span className="flex items-center gap-1.5"><Layers className="h-4 w-4 text-primary" />60 cards</span>
          <span className="flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-accent" />3 mana per turn</span>
        </div>
      </div>
      <RulesDialog open={rules} onOpenChange={setRules} />
    </div>
  );
}

export function SpoilsScreen({ g, onPick }: { g: Game; onPick: (id: CardId | null) => void }) {
  const [chosen, setChosen] = useState<CardId | null>(null);
  const next = ENEMIES[g.route[g.encounter + 1]];
  return (
    <div className="relative z-10 h-[100dvh] overflow-hidden">
      <SceneImage scene={ENCOUNTER_SCENE[Math.floor(g.encounter / 3)]} className="opacity-35 blur-[2px] scale-105" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,13,20,0.4),rgba(13,13,20,0.95)_75%)]" />
    <div className="relative flex h-full flex-col items-center justify-center gap-5 overflow-y-auto px-4 py-6 text-center">
      <div className="text-sm text-muted-foreground">
        Fight {g.encounter + 1} of 9 cleared · Health restored to <span className="text-destructive font-bold">{g.player.hp}/{g.player.maxHp}</span>
      </div>
      <h2 className="font-display text-4xl font-black mc-gold-text sm:text-5xl">Choose Your Spoils</h2>
      <p className="text-muted-foreground">Add one card to your deck, or skip to keep it lean.</p>
      <div className="flex flex-wrap justify-center gap-6">
        {g.rewards.map((id, i) => (
          <motion.button
            key={id}
            initial={{ opacity: 0, y: 40, rotateY: 90 }}
            animate={{ opacity: 1, y: chosen === id ? -12 : 0, rotateY: 0 }}
            transition={{ delay: i * 0.15, type: 'spring', stiffness: 200, damping: 20 }}
            whileHover={{ y: -12, scale: 1.04 }}
            onClick={() => setChosen(id)}
            className="w-36 sm:w-44"
          >
            <GameCard def={CARDS[id]} glow={chosen === id} className={cn(chosen && chosen !== id && 'opacity-60')} />
          </motion.button>
        ))}
      </div>
      <div className="flex items-center gap-3 pt-2">
        <button onClick={() => onPick(null)} className="mc-btn-ghost px-6 py-2.5">Skip</button>
        <button onClick={() => onPick(chosen)} disabled={!chosen} className="mc-btn px-6 py-2.5">
          Take card & face {next.name}
        </button>
      </div>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <div className="mc-portrait h-10 w-10"><EnemyPortrait id={next.id} /></div>
        Next: {next.name} · {next.maxHp} HP
      </div>
    </div>
    </div>
  );
}

export function EndOverlay({ g, won, onAgain, onTitle }: { g: Game; won: boolean; onAgain: () => void; onTitle: () => void }) {
  const foe = ENEMIES[g.route[g.encounter]];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={cn('fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm', won ? 'bg-background/75' : 'bg-destructive/20')}
    >
      <div className="absolute inset-0 overflow-hidden"><SceneImage scene={won ? 'victory' : 'defeat'} className="opacity-60" /></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.9))]" />
      <motion.div
        initial={{ scale: 0.8, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 180, damping: 18 }}
        className={cn('mc-panel relative w-full max-w-lg p-8 text-center', !won && 'border-destructive/70')}
      >
        <div className="mx-auto mb-3 h-28 w-28">{won ? <ChestArt /> : <div className="mc-portrait mx-auto h-24 w-24 grayscale-[30%]"><EnemyPortrait id={foe.id} /></div>}</div>
        <h2 className={cn('font-display text-4xl font-black', won ? 'mc-gold-text' : 'text-destructive')}>
          {won ? 'The Chest Is Yours' : DEFEAT.title}
        </h2>
        <p className="mt-2 text-muted-foreground">
          {won ? 'Wren Ashgrove opened the chest, and the stars came back over the western sea.' : `${foe.name} has ended your run. ${DEFEAT.paragraphs[1]}`}
        </p>
        <div className="my-6 grid grid-cols-3 gap-4">
          <Stat v={`${won ? 9 : g.encounter} / 9`} l="Encounters" />
          <Stat v={g.stats.turns} l="Turns taken" />
          <Stat v={g.stats.dealt} l="Damage dealt" />
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={onAgain} className="mc-btn px-8 py-3 text-lg">Play Again</button>
          <button onClick={onTitle} className="mc-btn-ghost px-5 py-3">Title Screen</button>
        </div>
      </motion.div>
    </motion.div>
  );
}

const Stat = ({ v, l }: { v: string | number; l: string }) => (
  <div>
    <div className="font-display text-2xl font-bold text-foreground">{v}</div>
    <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
  </div>
);

void RARITY_LABEL;
