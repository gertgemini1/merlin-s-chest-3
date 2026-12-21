import { useReducer, useRef } from 'react';
import {
  CARDS,
  ENERGY_PER_TURN,
  FIGHTS_PER_ACT,
  HAND_SIZE,
  HEAL_BETWEEN,
  PLAYER_MAX_HP,
  RARITY_WEIGHT,
  REWARD_POOL,
  STARTING_DECK,
  TOTAL_FIGHTS,
  type CardId,
} from './data';
import { buildRoute, ENEMIES, type EnemyId, type Intent } from './enemies';
import { play, type Sfx } from './sfx';
import { CHAPTER_INTROS, EPILOGUE, INTERLUDES, PROLOGUE, type Chapter } from './lore';

export interface CardInst { uid: string; id: CardId }
export interface Fighter {
  hp: number; maxHp: number; block: number; burn: number; stun: boolean;
  strength: number; weak: number; vuln: number; thorns: number; regen: number;
}
export type Phase = 'title' | 'story' | 'battle' | 'spoils' | 'victory' | 'defeat';
export type Target = 'player' | 'enemy';
export interface Floater { id: number; target: Target; text: string; kind: 'dmg' | 'heal' | 'block' | 'burn' | 'status' }
export type FxName = 'slash' | 'fire' | 'lightning' | 'arcane' | 'claw' | 'shield' | 'heal' | 'insight';
export interface Fx { id: number; kind: FxName; at: Target }
export type StoryNext = 'intro' | 'battle' | 'spoils' | 'victory';

export interface SaveEvent {
  event: 'start' | 'progress' | 'won' | 'lost';
  encounter: number;
  health: number;
  deck: CardId[];
  route: EnemyId[];
  turns: number;
  dealt: number;
}

export interface Game {
  phase: Phase;
  story: Chapter;
  storyNext: StoryNext;
  route: EnemyId[];
  encounter: number;
  turn: number;
  deck: CardId[];
  draw: CardInst[];
  hand: CardInst[];
  played: CardInst[];
  discard: CardInst[];
  exhausted: CardInst[];
  energy: number;
  player: Fighter;
  enemy: Fighter;
  intentIdx: number;
  busy: boolean;
  enemyTurn: boolean;
  exitMode: 'play' | 'discard';
  floaters: Floater[];
  fx: Fx[];
  shakeKey: number;
  shakeHeavy: boolean;
  flash: { key: number; color: 'white' | 'red' | 'cyan' | 'green' };
  shuffleKey: number;
  rewards: CardId[];
  stats: { turns: number; dealt: number };
}

let uidN = 0;
const uid = () => `c${++uidN}`;
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
const fighter = (max: number): Fighter => ({ hp: max, maxHp: max, block: 0, burn: 0, stun: false, strength: 0, weak: 0, vuln: 0, thorns: 0, regen: 0 });

function rollRewards(minRare: boolean): CardId[] {
  const picks: CardId[] = [];
  while (picks.length < 3) {
    const pool = REWARD_POOL.filter(id => !picks.includes(id) && (!minRare || CARDS[id].rarity !== 'common'));
    const total = pool.reduce((s, id) => s + RARITY_WEIGHT[CARDS[id].rarity], 0);
    let r = Math.random() * total;
    const pick = pool.find(id => (r -= RARITY_WEIGHT[CARDS[id].rarity]) <= 0) ?? pool[0];
    picks.push(pick);
  }
  return picks;
}

function initial(): Game {
  const route = buildRoute();
  return {
    phase: 'title', story: PROLOGUE, storyNext: 'intro', route, encounter: 0, turn: 0, deck: [...STARTING_DECK],
    draw: [], hand: [], played: [], discard: [], exhausted: [], energy: ENERGY_PER_TURN,
    player: fighter(PLAYER_MAX_HP), enemy: fighter(ENEMIES[route[0]].maxHp),
    intentIdx: 0, busy: false, enemyTurn: false, exitMode: 'discard',
    floaters: [], fx: [], shakeKey: 0, shakeHeavy: false, flash: { key: 0, color: 'white' },
    shuffleKey: 0, rewards: [], stats: { turns: 0, dealt: 0 },
  };
}

const CARD_FX: Record<string, FxName> = { slash: 'slash', fire: 'fire', lightning: 'lightning', arcane: 'arcane' };
const FX_SOUND: Record<FxName, Sfx> = { slash: 'slash', fire: 'fire', lightning: 'lightning', arcane: 'arcane', claw: 'claw', shield: 'shield', heal: 'heal', insight: 'insight' };
const actOf = (encounter: number) => Math.floor(encounter / FIGHTS_PER_ACT);

export function useGame(onSave?: (e: SaveEvent) => void) {
  const ref = useRef<Game>(initial());
  const [, force] = useReducer((x: number) => x + 1, 0);
  const g = ref.current;
  const fxId = useRef(0);
  const saveRef = useRef(onSave);
  saveRef.current = onSave;

  const save = (event: SaveEvent['event']) =>
    saveRef.current?.({ event, encounter: g.encounter, health: g.player.hp, deck: g.deck, route: g.route, turns: g.stats.turns, dealt: g.stats.dealt });

  const float = (target: Target, text: string, kind: Floater['kind']) => {
    const id = ++fxId.current;
    g.floaters = [...g.floaters, { id, target, text, kind }];
    force();
    setTimeout(() => { g.floaters = g.floaters.filter(f => f.id !== id); force(); }, 1500);
  };
  const effect = (kind: FxName, at: Target) => {
    const id = ++fxId.current;
    g.fx = [...g.fx, { id, kind, at }];
    play(FX_SOUND[kind]);
    force();
    setTimeout(() => { g.fx = g.fx.filter(p => p.id !== id); force(); }, 1300);
  };
  const flash = (color: Game['flash']['color']) => { g.flash = { key: g.flash.key + 1, color }; };
  const fighterOf = (t: Target) => (t === 'player' ? g.player : g.enemy);
  const other = (t: Target): Target => (t === 'player' ? 'enemy' : 'player');

  /** Raw damage to a target. Returns the damage that got through Shield. */
  const hit = (target: Target, amount: number, ignoreBlock = false): number => {
    const f = fighterOf(target);
    let dmg = amount;
    if (!ignoreBlock && f.block > 0) {
      const absorbed = Math.min(f.block, dmg);
      f.block -= absorbed;
      dmg -= absorbed;
      if (absorbed) { float(target, `-${absorbed}`, 'block'); play('block'); }
    }
    f.hp = Math.max(0, f.hp - dmg);
    if (dmg > 0) float(target, `-${dmg}`, ignoreBlock ? 'burn' : 'dmg');
    if (dmg > 0) play(ignoreBlock ? 'burn' : dmg >= 10 ? 'hit_heavy' : 'hit', { delay: 0.04 });
    if (dmg >= 5) { g.shakeKey++; g.shakeHeavy = dmg >= 10; }
    if (dmg > 0 && target === 'player') flash('red');
    if (target === 'enemy') g.stats.dealt += dmg;
    force();
    return dmg;
  };

  /** An attack from one fighter to another, with Strength, Weak, Vulnerable and Thorns. */
  const attack = async (from: Target, base: number, hits = 1, mult = 1): Promise<number> => {
    const a = fighterOf(from);
    const to = other(from);
    const d = fighterOf(to);
    let total = 0;
    for (let i = 0; i < hits; i++) {
      if (d.hp <= 0 || a.hp <= 0) break;
      let dmg = (base + a.strength) * mult;
      if (a.weak > 0) dmg *= 0.75;
      if (d.vuln > 0) dmg *= 1.5;
      total += hit(to, Math.max(0, Math.floor(dmg)));
      if (d.thorns > 0) hit(from, d.thorns, true);
      if (hits > 1) await sleep(130);
    }
    return total;
  };

  const status = (t: Target, key: 'burn' | 'weak' | 'vuln' | 'strength' | 'thorns' | 'regen', n: number, label: string) => {
    if (!n) return;
    fighterOf(t)[key] += n;
    float(t, `${label} +${n}`, key === 'burn' ? 'burn' : 'status');
    if (key === 'weak' || key === 'vuln') play('curse', { volume: 0.7 });
  };

  const drawOne = () => {
    if (g.hand.length >= 10) return;
    if (g.draw.length === 0) {
      if (g.discard.length === 0) return;
      g.draw = shuffle(g.discard);
      g.discard = [];
      g.shuffleKey++;
      play('shuffle');
    }
    const card = g.draw.pop()!;
    g.hand = [...g.hand, card];
    play('draw');
    force();
  };
  const drawCards = async (n: number) => {
    for (let i = 0; i < n; i++) { drawOne(); await sleep(110); }
  };

  const lose = () => { play('defeat'); g.phase = 'defeat'; save('lost'); force(); };

  /** Start-of-turn upkeep: Shield and Thorns fade, Burn ticks, Regeneration heals, debuffs wear off. */
  const upkeep = async (t: Target): Promise<boolean> => {
    const f = fighterOf(t);
    f.block = 0;
    if (t === 'player') f.thorns = 0;
    if (f.burn > 0) {
      effect('fire', t);
      hit(t, f.burn, true);
      f.burn--;
      await sleep(600);
      if (f.hp <= 0) return false;
    }
    if (f.regen > 0) {
      const healed = Math.min(f.regen, f.maxHp - f.hp);
      f.hp += healed;
      if (healed) float(t, `+${healed}`, 'heal');
      f.regen--;
    }
    if (f.weak > 0) f.weak--;
    if (f.vuln > 0) f.vuln--;
    force();
    return true;
  };

  const startPlayerTurn = async () => {
    g.turn++;
    g.stats.turns++;
    g.enemyTurn = false;
    if (!(await upkeep('player'))) return lose();
    g.energy = ENERGY_PER_TURN;
    force();
    await drawCards(HAND_SIZE);
    g.busy = false;
    force();
  };

  const startEncounter = async (idx: number) => {
    const def = ENEMIES[g.route[idx]];
    const keep = g.player;
    Object.assign(g, {
      phase: 'battle', encounter: idx, turn: 0, enemy: fighter(def.maxHp), intentIdx: 0,
      draw: shuffle(g.deck.map(id => ({ uid: uid(), id }))), hand: [], played: [], discard: [], exhausted: [],
      busy: true, enemyTurn: false,
    });
    g.player = { ...fighter(keep.maxHp), hp: keep.hp };
    force();
    play('battle', { vary: false });
    play('shuffle', { delay: 0.9 });
    await sleep(1600);
    await startPlayerTurn();
  };

  const tell = (story: Chapter, next: StoryNext) => {
    g.story = story;
    g.storyNext = next;
    g.phase = 'story';
    force();
  };

  /** Enter fight `idx`: acts open with a story chapter, other fights go straight to battle. */
  const enterFight = (idx: number) => {
    g.encounter = idx;
    if (idx % FIGHTS_PER_ACT === 0) tell(CHAPTER_INTROS[actOf(idx)], 'battle');
    else void startEncounter(idx);
  };

  const winEncounter = async () => {
    flash('white');
    play('victory', { vary: false });
    await sleep(900);
    if (g.encounter >= TOTAL_FIGHTS - 1) {
      save('won');
      return tell(EPILOGUE, 'victory');
    }
    const wasBoss = ENEMIES[g.route[g.encounter]].boss;
    g.player.hp = Math.min(g.player.maxHp, g.player.hp + HEAL_BETWEEN);
    g.rewards = rollRewards(Boolean(wasBoss));
    if (wasBoss) return tell(INTERLUDES[actOf(g.encounter)], 'spoils');
    g.phase = 'spoils';
    force();
  };

  const continueStory = () => {
    play('page');
    if (g.storyNext === 'intro') return enterFight(g.encounter);
    if (g.storyNext === 'battle') return void startEncounter(g.encounter);
    if (g.storyNext === 'spoils') { g.phase = 'spoils'; force(); return; }
    g.phase = 'victory';
    force();
  };

  const playCard = async (cardUid: string): Promise<'ok' | 'energy' | 'busy'> => {
    if (g.busy || g.phase !== 'battle' || g.enemyTurn) return 'busy';
    const card = g.hand.find(c => c.uid === cardUid);
    if (!card) return 'busy';
    const def = CARDS[card.id];
    if (def.cost > g.energy) return 'energy';
    g.busy = true;
    g.energy -= def.cost;
    g.exitMode = 'play';
    g.hand = g.hand.filter(c => c.uid !== cardUid);
    g.played = [...g.played, card];
    force();
    play('play');
    await sleep(260);

    if (def.strength) status('player', 'strength', def.strength, 'Strength');
    if (def.selfDmg) hit('player', def.selfDmg, true);
    if (def.block) { effect('shield', 'player'); g.player.block += def.block; float('player', `+${def.block}`, 'block'); }
    if (def.thorns) status('player', 'thorns', def.thorns, 'Thorns');

    const deals = def.dmg !== undefined || def.blockDmg;
    if (def.fx !== 'none') {
      effect(CARD_FX[def.fx], 'enemy');
      if (def.fx === 'lightning' || def.fx === 'arcane') flash('cyan');
      await sleep(def.fx === 'slash' ? 220 : 380);
    }
    if (deals) {
      let base = def.blockDmg ? g.player.block : def.dmg ?? 0;
      if (def.burnBonus) base += def.burnBonus * g.enemy.burn;
      const mult = def.execute && g.enemy.hp < g.enemy.maxHp * 0.3 ? 2 : 1;
      if (mult > 1) float('enemy', 'Execute!', 'status');
      const dealt = await attack('player', base, def.hits ?? 1, mult);
      if (def.lifesteal && dealt > 0) {
        const healed = Math.min(dealt, g.player.maxHp - g.player.hp);
        g.player.hp += healed;
        if (healed) { effect('heal', 'player'); float('player', `+${healed}`, 'heal'); }
      }
    }
    if (def.burn) status('enemy', 'burn', def.burn, 'Burn');
    if (def.weak) status('enemy', 'weak', def.weak, 'Weak');
    if (def.vuln) status('enemy', 'vuln', def.vuln, 'Vulnerable');
    if (def.stun) { play('thunder_far', { volume: 0.6 }); g.enemy.stun = true; float('enemy', 'Stunned', 'status'); }
    if (def.heal) {
      effect('heal', 'player');
      flash('green');
      const healed = Math.min(def.heal, g.player.maxHp - g.player.hp);
      g.player.hp += healed;
      float('player', `+${healed}`, 'heal');
    }
    if (def.regen) status('player', 'regen', def.regen, 'Regen');
    if (def.energy) { g.energy += def.energy; float('player', `+${def.energy} Energy`, 'status'); }
    if (def.exhaust) {
      g.played = g.played.filter(c => c.uid !== card.uid);
      g.exhausted = [...g.exhausted, card];
    }
    if (def.draw) effect('insight', 'player');
    force();
    if (def.draw) await drawCards(def.draw);
    if (g.player.hp <= 0) return (lose(), 'ok');
    if (g.enemy.hp <= 0) { await winEncounter(); return 'ok'; }
    g.busy = false;
    g.exitMode = 'discard';
    force();
    return 'ok';
  };

  const enemyAct = async (intent: Intent) => {
    if (intent.strength) { status('enemy', 'strength', intent.strength, 'Strength'); await sleep(350); }
    if (intent.heal) {
      effect('heal', 'enemy');
      const healed = Math.min(intent.heal, g.enemy.maxHp - g.enemy.hp);
      g.enemy.hp += healed;
      float('enemy', `+${healed}`, 'heal');
      await sleep(350);
    }
    if (intent.block) { effect('shield', 'enemy'); g.enemy.block += intent.block; float('enemy', `+${intent.block}`, 'block'); await sleep(400); }
    if (intent.dmg) { effect('claw', 'player'); await sleep(300); await attack('enemy', intent.dmg, intent.hits ?? 1); }
    if (intent.burn) { effect('fire', 'player'); status('player', 'burn', intent.burn, 'Burn'); }
    if (intent.weak) status('player', 'weak', intent.weak, 'Weak');
    if (intent.vuln) status('player', 'vuln', intent.vuln, 'Vulnerable');
    force();
  };

  const endTurn = async () => {
    if (g.busy || g.phase !== 'battle') return;
    g.busy = true;
    g.enemyTurn = true;
    g.exitMode = 'discard';
    g.discard = [...g.discard, ...g.hand, ...g.played];
    g.hand = [];
    g.played = [];
    force();
    play('endturn', { vary: false });
    await sleep(750);
    const def = ENEMIES[g.route[g.encounter]];
    if (!(await upkeep('enemy'))) { await winEncounter(); return; }
    if (g.enemy.stun) {
      g.enemy.stun = false;
      effect('lightning', 'enemy');
      float('enemy', 'Stunned!', 'status');
      await sleep(900);
    } else {
      await enemyAct(def.pattern[g.intentIdx % def.pattern.length]);
      await sleep(800);
      if (g.enemy.hp <= 0) { await winEncounter(); return; }
      if (g.player.hp <= 0) return lose();
    }
    g.intentIdx++;
    await startPlayerTurn();
  };

  const newRun = () => {
    Object.assign(g, initial());
    save('start');
    tell(PROLOGUE, 'intro');
  };
  const resumeRun = (s: { encounter: number; health: number; deck: CardId[]; route: EnemyId[]; turns: number; dealt: number }) => {
    Object.assign(g, initial());
    if (s.route.length === TOTAL_FIGHTS && s.route.every(id => ENEMIES[id])) g.route = s.route;
    g.encounter = Math.min(s.encounter, TOTAL_FIGHTS - 1);
    g.player.hp = Math.max(1, Math.min(PLAYER_MAX_HP, s.health));
    if (s.deck.length >= 5) g.deck = s.deck;
    g.stats = { turns: s.turns, dealt: s.dealt };
    tell(CHAPTER_INTROS[actOf(g.encounter)], 'battle');
  };
  const toTitle = () => { Object.assign(g, initial()); force(); };
  const pickReward = (id: CardId | null) => {
    if (id) { g.deck = [...g.deck, id]; play('reward'); }
    g.encounter++;
    save('progress');
    enterFight(g.encounter);
  };

  const enemyDef = ENEMIES[g.route[g.encounter]];
  const intent = enemyDef.pattern[g.intentIdx % enemyDef.pattern.length];
  return { g, enemyDef, intent, act: actOf(g.encounter), playCard, endTurn, newRun, resumeRun, toTitle, pickReward, continueStory,
    cheat: (fn: (game: Game) => void) => { fn(g); force(); },
    cheatDraw: (n: number) => { void drawCards(n); },
    cheatJump: (idx: number) => { g.encounter = Math.max(0, Math.min(TOTAL_FIGHTS - 1, idx)); enterFight(g.encounter); },
    newUid: uid,
  };
}

export type GameApi = ReturnType<typeof useGame>;
