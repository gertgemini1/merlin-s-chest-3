import { motion } from 'framer-motion';
import { useState } from 'react';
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
import { Flourish, Ornament, Relic, type RelicName } from './Relic';
import { TitleFx } from './TitleFx';

export interface TitleSave { encounter: number; health: number; runsWon: number; runsPlayed: number; runInProgress: boolean }

export function TitleScreen({ onStart, onResume, signedIn, name, save, loadingSave }: {
  onStart: () => void; onResume: () => void; signedIn: boolean; name?: string; save: TitleSave | null; loadingSave: boolean;
}) {
  const [rules, setRules] = useState(false);
  const canResume = Boolean(save?.runInProgress);
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 18, filter: 'blur(8px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' }, transition: { delay, duration: 1.1 } });
  return (
    <div className="relative z-10 h-[100dvh] overflow-hidden">
      <motion.div className="absolute inset-0" initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1.03, opacity: 1 }} transition={{ duration: 22, ease: 'linear', opacity: { duration: 2 } }}>
        <SceneImage scene="title" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85))]" />
      <TitleFx />
      <div className="relative flex h-full flex-col items-center justify-center gap-4 overflow-y-auto px-5 py-14 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4 }} className="mc-float h-28 w-28 sm:h-40 sm:w-40 drop-shadow-[0_0_50px_rgba(0,240,255,0.6)]">
          <ChestArt />
        </motion.div>
        <motion.div {...rise(0.3)}><Ornament><span className="mc-title-kicker">A Gothic Duel</span></Ornament></motion.div>
        <h1 className="mc-title -my-4 sm:-my-8">
          <span className="sr-only">Merlin's Chest</span>
          <motion.img
            src="https://images.fillout.com/962167/5uyzbycpj7/generated-images/ffyTP6WyWkYDDaFmkqscdk/img_Ix36OilxswudO80M.jpg"
            alt="" aria-hidden draggable={false}
            initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="mc-logo-img w-[min(92vw,720px)]"
          />
        </h1>
        <motion.div {...rise(1)}><Flourish className="w-64 sm:w-80" /></motion.div>
        <motion.p {...rise(1.1)} className="mc-tagline max-w-xl text-left sm:text-center">
          The old wizard is dead. Three ruined guardians stand between you and the chest he left behind. Reach it first.
        </motion.p>
        <motion.div {...rise(1.4)} className="flex flex-wrap justify-center gap-3 pt-1">
          {canResume && save && (
            <button onClick={onResume} className="mc-btn px-8 py-3.5 text-sm sm:text-base">Continue · Fight {save.encounter + 1} of 9</button>
          )}
          <button onClick={onStart} className={canResume ? 'mc-btn-ghost px-7 py-3.5 text-sm' : 'mc-btn px-10 py-3.5 text-base'}>
            {canResume ? 'New Run' : 'Begin the Run'}
          </button>
          <button onClick={() => setRules(true)} className="mc-btn-ghost flex items-center gap-2 px-6 py-3.5 text-sm"><Relic name="book" />How to Play</button>
        </motion.div>
        <motion.div {...rise(1.7)}>
          {signedIn ? (
            <div className="mc-panel flex items-center gap-3 px-5 py-3 text-left">
              <Relic name="key" className="h-9 w-9" />
              <div className="font-story text-base leading-snug">
                <div className="font-display text-xs uppercase tracking-[0.2em] text-primary">Welcome back{name ? `, ${name}` : ''}</div>
                <div className="text-foreground/80">
                  {loadingSave ? 'Unsealing your save…' : save ? `Your progress is kept. Runs won: ${save.runsWon} of ${save.runsPlayed}.` : 'Your progress is kept automatically.'}
                </div>
              </div>
            </div>
          ) : (
            <div className="mc-panel flex flex-col items-center gap-3 px-6 py-4 sm:flex-row">
              <Relic name="letter" className="h-11 w-11" />
              <div className="text-center sm:text-left">
                <div className="font-display text-sm font-bold uppercase tracking-[0.18em] text-primary">Keep your progress</div>
                <div className="font-story text-base text-foreground/75">Sign in with your email to keep your deck and resume between visits.</div>
              </div>
              <button onClick={() => loginWithRedirect()} className="mc-btn shrink-0 px-5 py-2.5 text-xs">Sign In</button>
            </div>
          )}
        </motion.div>
        <motion.div {...rise(2)} className="flex flex-wrap justify-center gap-x-7 gap-y-2 pt-1">
          <Feature relic="swords" big="9 Fights" small="3 acts · 33 foes" />
          <Feature relic="cards" big="60 Cards" small="to collect" />
          <Feature relic="crystal" big="3 Mana" small="each turn" />
        </motion.div>
      </div>
      <RulesDialog open={rules} onOpenChange={setRules} />
    </div>
  );
}

function Feature({ relic, big, small }: { relic: RelicName; big: string; small: string }) {
  return (
    <div className="flex items-center gap-2.5 text-left">
      <Relic name={relic} className="h-10 w-10" />
      <div className="leading-tight">
        <div className="font-display text-sm font-bold tracking-[0.12em] mc-gold-text">{big}</div>
        <div className="font-story text-sm italic text-foreground/65">{small}</div>
      </div>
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
      <Ornament><span className="mc-title-kicker">Victory</span></Ornament>
      <h2 className="font-deco text-4xl font-black mc-gold-text sm:text-6xl">Choose Your Spoils</h2>
      <p className="font-story text-lg italic text-foreground/75">Add one card to your deck, or skip to keep it lean.</p>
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
        <h2 className={cn('font-deco text-4xl font-black', won ? 'mc-gold-text' : 'text-destructive')}>
          {won ? 'The Chest Is Yours' : DEFEAT.title}
        </h2>
        <p className="mt-2 font-story text-lg italic text-foreground/75">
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
