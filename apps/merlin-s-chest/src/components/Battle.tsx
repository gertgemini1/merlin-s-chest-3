import { AnimatePresence, motion, useAnimate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CARDS } from '../game/data';
import { EnemyPortrait, PlayerPortrait } from '../game/portraits';
import { FlameIcon, ShieldIcon, SwordIcon } from '../game/art';
import type { GameApi } from '../game/useGame';
import { ACT_NAMES, ENEMIES, type Intent } from '../game/enemies';
import { Bars, Floaters } from './HudParts';
import { CardBack, GameCard } from './GameCard';
import { Hand } from './Hand';
import { PileDialog, type PileName } from './PileDialog';
import { CinematicFx, ScreenFlash } from './CinematicFx';
import { ENCOUNTER_SCENE, SceneImage } from '../game/scenes';
import { useCardWidth } from './useCardWidth';
import { BattleFigures } from './BattleFigures';

export function Battle({ api }: { api: GameApi }) {
  const { g } = api;
  const { cw, w } = useCardWidth();
  const [scope, animate] = useAnimate();
  const [pile, setPile] = useState<PileName | null>(null);

  useEffect(() => {
    if (g.shakeKey && scope.current) {
      const k = g.shakeHeavy ? 2 : 1;
      void animate(scope.current, { x: [0, -14 * k, 12 * k, -9 * k, 7 * k, -3, 0], y: [0, 6 * k, -5 * k, 4, -2, 0], scale: [1, 1.015 * (g.shakeHeavy ? 1.01 : 1), 1] }, { duration: 0.5 });
    }
  }, [g.shakeKey, g.shakeHeavy, animate, scope]);

  return (
    <div className="relative h-[100dvh] overflow-hidden">
    <motion.div key={api.act} className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1.03 }} transition={{ duration: 20, ease: 'linear' }}>
      <SceneImage scene={ENCOUNTER_SCENE[api.act]} className="opacity-50" />
    </motion.div>
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(13,13,20,0.25),rgba(13,13,20,0.92)_75%)]" />
    <BattleFigures api={api} />
    <EncounterBanner api={api} />
    <div ref={scope} className="relative flex h-full flex-col">
      <header className="relative z-30 flex items-center justify-between gap-2 px-4 py-2 pr-48">
        <div className="font-display text-xs tracking-[0.2em] text-primary/80 uppercase sm:text-sm">
          <span className="hidden sm:inline">{ACT_NAMES[api.act]} · </span>Fight {g.encounter + 1} of 9 · Turn {g.turn}
        </div>
        <div className="hidden md:block"><CampaignPath api={api} /></div>
      </header>
      <EnemyZone api={api} />
      <Table api={api} cw={cw} />
      <PlayerZone api={api} cw={cw} vw={w} onPile={setPile} />
      <PileDialog open={pile !== null} tab={pile ?? 'draw'} onTab={setPile} onClose={() => setPile(null)} draw={g.draw} discard={g.discard} />
    </div>
    <CinematicFx items={g.fx} />
    <ScreenFlash flash={g.flash} />
    </div>
  );
}

function EnemyZone({ api }: { api: GameApi }) {
  const { g, enemyDef, intent } = api;
  return (
    <div className="relative z-10 flex justify-center px-4">
      <motion.div
        key={enemyDef.id}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="mc-panel flex w-full max-w-xl items-center gap-4 px-4 py-3"
      >
        <div className="relative shrink-0">
          <motion.div
            id="mc-enemy-portrait"
            className="mc-portrait h-[13vh] w-[13vh] min-h-16 min-w-16"
            animate={g.enemyTurn ? { scale: [1, 1.06, 1] } : { scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <EnemyPortrait id={enemyDef.id} />
          </motion.div>
          <Floaters items={g.floaters.filter(f => f.target === 'enemy')} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <div className="min-w-0">
              <div className="truncate font-display text-lg font-bold mc-gold-text">{enemyDef.name}</div>
              <div className="truncate text-xs italic text-muted-foreground">{enemyDef.title}</div>
            </div>
            <IntentBadge intent={intent} strength={g.enemy.strength} stunned={g.enemy.stun} />
          </div>
          <div className="mt-2"><Bars f={g.enemy} /></div>
        </div>
      </motion.div>
    </div>
  );
}

function IntentBadge({ intent, strength, stunned }: { intent: Intent; strength: number; stunned: boolean }) {
  const dmg = intent.dmg ? intent.dmg + strength : 0;
  return (
    <div className="shrink-0 rounded-lg border border-destructive/60 bg-destructive/15 px-2 py-1 text-right" title="What the enemy will do next turn">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Intent</div>
      {stunned ? (
        <div className="font-display text-sm font-bold text-accent">✦ Stunned</div>
      ) : (
        <div className="flex flex-wrap items-center justify-end gap-x-2 font-display text-sm font-bold [&_svg]:h-3.5 [&_svg]:w-3.5">
          {dmg ? <span className="flex items-center gap-0.5 text-destructive"><SwordIcon />{dmg}{intent.hits ? `×${intent.hits}` : ''}</span> : null}
          {intent.block ? <span className="flex items-center gap-0.5 text-sky-300"><ShieldIcon />{intent.block}</span> : null}
          {intent.burn ? <span className="flex items-center gap-0.5 text-orange-400"><FlameIcon />{intent.burn}</span> : null}
          {intent.weak ? <span className="text-violet-300">Weak {intent.weak}</span> : null}
          {intent.vuln ? <span className="text-amber-300">Vuln {intent.vuln}</span> : null}
          {intent.strength ? <span className="text-red-300">+{intent.strength} Str</span> : null}
          {intent.heal ? <span className="text-emerald-300">Heal {intent.heal}</span> : null}
        </div>
      )}
      <div className="text-[10px] italic text-foreground/70">{intent.label}</div>
    </div>
  );
}

function CampaignPath({ api }: { api: GameApi }) {
  const { g } = api;
  return (
    <div className="flex items-center gap-1" aria-label={`Fight ${g.encounter + 1} of 9`}>
      {g.route.map((id, i) => {
        const boss = ENEMIES[id].boss;
        const state = i < g.encounter ? 'done' : i === g.encounter ? 'now' : 'next';
        return (
          <div key={i} className="flex items-center gap-1">
            <div
              title={state === 'next' && !boss ? 'Unknown foe' : ENEMIES[id].name}
              className={`rotate-45 border ${boss ? 'h-3 w-3' : 'h-2 w-2'} ${
                state === 'done' ? 'border-primary bg-primary' : state === 'now' ? 'border-accent bg-accent shadow-[0_0_10px_#00f0ff]' : 'border-primary/50 bg-transparent'
              }`}
            />
            {i < 8 && <div className={`h-px ${i % 3 === 2 ? 'w-3 bg-primary/70' : 'w-1.5 bg-primary/30'}`} />}
          </div>
        );
      })}
    </div>
  );
}

function Table({ api, cw }: { api: GameApi; cw: number }) {
  const { g } = api;
  const slotW = Math.round(cw * 0.78);
  const shown = g.played.slice(-5);
  return (
    <div className="relative z-0 flex min-h-0 flex-1 items-center justify-center px-3 py-2">
      <div className="mc-velvet relative flex backdrop-blur-[2px] h-full max-h-[300px] w-full max-w-4xl items-center justify-center rounded-[28px] px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={g.enemyTurn ? 'enemy' : 'you'}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-2 font-display text-[11px] uppercase tracking-[0.35em] text-primary/70"
          >
            {g.enemyTurn ? "Enemy's turn" : 'Your turn'}
          </motion.div>
        </AnimatePresence>
        <div className="flex gap-2 sm:gap-4">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="mc-slot relative" style={{ width: slotW }}>
              <AnimatePresence>
                {shown[i] && (
                  <motion.div
                    key={shown[i].uid}
                    className="absolute inset-0"
                    initial={{ y: 140, scale: 1.3, opacity: 0, rotate: -8 }}
                    animate={{ y: 0, scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ x: 300, opacity: 0, rotate: 30, scale: 0.6 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  >
                    <GameCard def={CARDS[shown[i].id]} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlayerZone({ api, cw, vw, onPile }: { api: GameApi; cw: number; vw: number; onPile: (p: PileName) => void }) {
  const { g } = api;
  const locked = g.busy || g.enemyTurn;
  return (
    <div className="relative z-20 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2 px-3 pb-3">
      <div className="flex min-w-0 flex-col gap-2">
        <PlayerPanel api={api} />
        <PileButton label="Draw" count={g.draw.length} onClick={() => onPile('draw')} shuffleKey={g.shuffleKey} />
      </div>
      <div style={{ width: Math.min(vw * 0.55, cw * 6.4) }}>
        <Hand hand={g.hand} energy={g.energy} locked={locked} exitMode={g.exitMode} cw={cw} vw={vw} onPlay={api.playCard} />
      </div>
      <div className="flex min-w-0 flex-col items-end gap-2">
        <EnergyOrbs energy={g.energy} />
        <button onClick={() => void api.endTurn()} disabled={locked} className="mc-btn px-4 py-2 text-sm sm:px-6 sm:text-base">
          End Turn
        </button>
        <PileButton label="Discard" count={g.discard.length} onClick={() => onPile('discard')} />
      </div>
    </div>
  );
}

function PlayerPanel({ api }: { api: GameApi }) {
  const { g } = api;
  return (
    <div className="mc-panel flex w-full max-w-[280px] items-center gap-3 p-2">
      <div className="relative shrink-0">
        <div id="mc-player-portrait" className="mc-portrait h-14 w-14 sm:h-16 sm:w-16"><PlayerPortrait /></div>
        <Floaters items={g.floaters.filter(f => f.target === 'player')} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate font-display text-sm font-bold text-primary">Merlin's Apprentice</div>
        <Bars f={g.player} />
      </div>
    </div>
  );
}

function EnergyOrbs({ energy }: { energy: number }) {
  return (
    <div className="flex items-center gap-2" aria-label={`${energy} energy`}>
      <span className="font-display text-xs uppercase tracking-widest text-accent">Mana</span>
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          className={i < energy ? 'mc-orb h-6 w-6 sm:h-7 sm:w-7' : 'mc-orb-empty h-6 w-6 sm:h-7 sm:w-7'}
          animate={{ scale: i < energy ? 1 : 0.85 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        />
      ))}
    </div>
  );
}

function PileButton({ label, count, onClick, shuffleKey }: { label: string; count: number; onClick: () => void; shuffleKey?: number }) {
  return (
    <button onClick={onClick} className="group flex items-center gap-2" title={`View ${label.toLowerCase()} pile`}>
      <motion.div
        key={shuffleKey}
        className="relative w-10 sm:w-12"
        initial={shuffleKey ? { rotate: -12, scale: 1.15 } : false}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 12 }}
      >
        <CardBack className="absolute left-1 top-1 opacity-60" />
        <CardBack className="relative transition-transform group-hover:-translate-y-1" />
      </motion.div>
      <div className="text-left">
        <div className="font-display text-lg font-bold leading-none text-foreground">{count}</div>
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      </div>
    </button>
  );
}

function EncounterBanner({ api }: { api: GameApi }) {
  const { g, enemyDef } = api;
  const [show, setShow] = useState(true);
  useEffect(() => {
    setShow(true);
    const t = setTimeout(() => setShow(false), 2400);
    return () => clearTimeout(t);
  }, [g.encounter]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          <div className="absolute inset-x-0 top-1/2 h-40 -translate-y-1/2 bg-gradient-to-r from-transparent via-black/85 to-transparent" />
          <div className="relative text-center">
            <motion.div initial={{ opacity: 0, letterSpacing: '1em' }} animate={{ opacity: 1, letterSpacing: '0.45em' }} transition={{ duration: 1 }} className="font-display text-xs uppercase text-accent sm:text-sm">
              {enemyDef.boss ? `Guardian of Act ${api.act + 1}` : `Fight ${g.encounter + 1} of 9`}
            </motion.div>
            <motion.div initial={{ scale: 1.6, opacity: 0, filter: 'blur(12px)' }} animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 0.7, delay: 0.2 }} className="font-display text-5xl font-black mc-gold-text sm:text-7xl">
              {enemyDef.name}
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-1 italic text-muted-foreground">
              {enemyDef.title}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
