export type CardType = 'attack' | 'defense' | 'spell';
export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';
export type FxKind = 'slash' | 'fire' | 'lightning' | 'arcane' | 'none';

export interface CardDef {
  id: string;
  name: string;
  type: CardType;
  rarity: Rarity;
  cost: number;
  text: string;
  dmg?: number;
  hits?: number;
  block?: number;
  heal?: number;
  draw?: number;
  burn?: number;
  stun?: boolean;
  energy?: number;
  weak?: number;
  vuln?: number;
  strength?: number;
  thorns?: number;
  regen?: number;
  selfDmg?: number;
  lifesteal?: boolean;
  execute?: boolean;
  blockDmg?: boolean;
  burnBonus?: number;
  exhaust?: boolean;
  fx: FxKind;
}
export type CardId = string;

type Def = Omit<CardDef, 'id'>;
const c = (d: Def) => d;

export const CARDS: Record<string, CardDef> = Object.fromEntries(
  Object.entries({
    // ---- Original ten ----
    strike: c({ name: 'Strike', type: 'attack', rarity: 'common', cost: 1, text: 'Deal 6 damage.', dmg: 6, fx: 'slash' }),
    cleave: c({ name: 'Cleave', type: 'attack', rarity: 'common', cost: 2, text: 'Deal 10 damage.', dmg: 10, fx: 'slash' }),
    ember: c({ name: 'Ember Bolt', type: 'spell', rarity: 'common', cost: 1, text: 'Deal 4 damage. Apply 2 Burn.', dmg: 4, burn: 2, fx: 'fire' }),
    shieldwall: c({ name: 'Shield Wall', type: 'defense', rarity: 'common', cost: 1, text: 'Gain 6 Shield.', block: 6, fx: 'none' }),
    aegis: c({ name: 'Aegis', type: 'defense', rarity: 'rare', cost: 2, text: 'Gain 12 Shield.', block: 12, fx: 'none' }),
    riposte: c({ name: 'Riposte', type: 'defense', rarity: 'common', cost: 1, text: 'Gain 4 Shield. Deal 4 damage.', block: 4, dmg: 4, fx: 'slash' }),
    moonwell: c({ name: 'Moonwell Draught', type: 'spell', rarity: 'common', cost: 1, text: 'Heal 6 health.', heal: 6, fx: 'none' }),
    insight: c({ name: 'Arcane Insight', type: 'spell', rarity: 'common', cost: 0, text: 'Draw 2 cards.', draw: 2, fx: 'none' }),
    thunder: c({ name: 'Thunderclap', type: 'spell', rarity: 'rare', cost: 2, text: 'Deal 5 damage. Stun the foe.', dmg: 5, stun: true, fx: 'lightning' }),
    soulfire: c({ name: 'Soulfire', type: 'spell', rarity: 'epic', cost: 3, text: 'Deal 15 damage.', dmg: 15, fx: 'arcane' }),
    // ---- Attacks ----
    twinfangs: c({ name: 'Twin Fangs', type: 'attack', rarity: 'common', cost: 1, text: 'Deal 3 damage twice.', dmg: 3, hits: 2, fx: 'slash' }),
    bloodletter: c({ name: 'Bloodletter', type: 'attack', rarity: 'rare', cost: 2, text: 'Deal 6 damage. Heal for the damage dealt.', dmg: 6, lifesteal: true, fx: 'slash' }),
    executioner: c({ name: "Executioner's Blade", type: 'attack', rarity: 'rare', cost: 2, text: 'Deal 8 damage. Double if the foe is below 30% health.', dmg: 8, execute: true, fx: 'slash' }),
    reckless: c({ name: 'Reckless Charge', type: 'attack', rarity: 'common', cost: 0, text: 'Deal 7 damage. Take 3 damage.', dmg: 7, selfDmg: 3, fx: 'slash' }),
    ironbash: c({ name: 'Iron Bash', type: 'attack', rarity: 'rare', cost: 1, text: 'Deal damage equal to your Shield.', blockDmg: true, fx: 'slash' }),
    whirling: c({ name: 'Whirling Steel', type: 'attack', rarity: 'rare', cost: 2, text: 'Deal 4 damage 3 times.', dmg: 4, hits: 3, fx: 'slash' }),
    sunder: c({ name: 'Sunder Armor', type: 'attack', rarity: 'common', cost: 1, text: 'Deal 5 damage. Apply 2 Vulnerable.', dmg: 5, vuln: 2, fx: 'slash' }),
    cripple: c({ name: 'Crippling Blow', type: 'attack', rarity: 'common', cost: 1, text: 'Deal 6 damage. Apply 2 Weak.', dmg: 6, weak: 2, fx: 'slash' }),
    warcry: c({ name: 'War Cry', type: 'attack', rarity: 'rare', cost: 1, text: 'Gain 2 Strength. Exhaust.', strength: 2, exhaust: true, fx: 'none' }),
    pommel: c({ name: 'Pommel Strike', type: 'attack', rarity: 'common', cost: 1, text: 'Deal 6 damage. Draw 1 card.', dmg: 6, draw: 1, fx: 'slash' }),
    dragonfang: c({ name: 'Dragonfang Spear', type: 'attack', rarity: 'epic', cost: 3, text: 'Deal 22 damage.', dmg: 22, fx: 'slash' }),
    searinglance: c({ name: 'Searing Lance', type: 'attack', rarity: 'rare', cost: 2, text: 'Deal 8 damage. Apply 3 Burn.', dmg: 8, burn: 3, fx: 'fire' }),
    quickdraw: c({ name: 'Quickdraw', type: 'attack', rarity: 'common', cost: 0, text: 'Deal 4 damage.', dmg: 4, fx: 'slash' }),
    berserk: c({ name: 'Berserker Rage', type: 'attack', rarity: 'epic', cost: 1, text: 'Gain 3 Strength. Take 4 damage. Exhaust.', strength: 3, selfDmg: 4, exhaust: true, fx: 'none' }),
    thousandcuts: c({ name: 'Thousand Cuts', type: 'attack', rarity: 'legendary', cost: 3, text: 'Deal 2 damage 8 times.', dmg: 2, hits: 8, fx: 'slash' }),
    headsman: c({ name: "Headsman's Toll", type: 'attack', rarity: 'epic', cost: 2, text: 'Deal 18 damage. Exhaust.', dmg: 18, exhaust: true, fx: 'slash' }),
    shadowstep: c({ name: 'Shadowstep', type: 'attack', rarity: 'rare', cost: 1, text: 'Deal 5 damage. Gain 1 Energy.', dmg: 5, energy: 1, fx: 'slash' }),
    // ---- Defense ----
    bulwark: c({ name: 'Bulwark', type: 'defense', rarity: 'common', cost: 2, text: 'Gain 16 Shield.', block: 16, fx: 'none' }),
    ironskin: c({ name: 'Iron Skin', type: 'defense', rarity: 'common', cost: 1, text: 'Gain 5 Shield and 3 Thorns.', block: 5, thorns: 3, fx: 'none' }),
    bramblemail: c({ name: 'Bramble Mail', type: 'defense', rarity: 'rare', cost: 2, text: 'Gain 8 Shield and 5 Thorns.', block: 8, thorns: 5, fx: 'none' }),
    parry: c({ name: 'Parry', type: 'defense', rarity: 'common', cost: 0, text: 'Gain 4 Shield.', block: 4, fx: 'none' }),
    holyward: c({ name: 'Holy Ward', type: 'defense', rarity: 'common', cost: 1, text: 'Gain 7 Shield. Heal 2.', block: 7, heal: 2, fx: 'none' }),
    stoneform: c({ name: 'Stoneform', type: 'defense', rarity: 'epic', cost: 3, text: 'Gain 25 Shield. Exhaust.', block: 25, exhaust: true, fx: 'none' }),
    deflect: c({ name: 'Deflect', type: 'defense', rarity: 'common', cost: 1, text: 'Gain 6 Shield. Apply 1 Weak.', block: 6, weak: 1, fx: 'none' }),
    shieldbash: c({ name: 'Shield Bash', type: 'defense', rarity: 'rare', cost: 2, text: 'Gain 8 Shield. Deal 8 damage.', block: 8, dmg: 8, fx: 'slash' }),
    trance: c({ name: 'Battle Trance', type: 'defense', rarity: 'common', cost: 1, text: 'Gain 5 Shield. Draw 1 card.', block: 5, draw: 1, fx: 'none' }),
    unbreakable: c({ name: 'Unbreakable', type: 'defense', rarity: 'rare', cost: 2, text: 'Gain 10 Shield and 1 Strength.', block: 10, strength: 1, fx: 'none' }),
    mirrorguard: c({ name: 'Mirror Guard', type: 'defense', rarity: 'rare', cost: 1, text: 'Gain 4 Shield and 6 Thorns.', block: 4, thorns: 6, fx: 'none' }),
    fortify: c({ name: 'Fortify', type: 'defense', rarity: 'common', cost: 1, text: 'Gain 9 Shield.', block: 9, fx: 'none' }),
    guardianangel: c({ name: 'Guardian Angel', type: 'defense', rarity: 'epic', cost: 2, text: 'Gain 10 Shield. Heal 5.', block: 10, heal: 5, fx: 'none' }),
    laststand: c({ name: 'Last Stand', type: 'defense', rarity: 'rare', cost: 1, text: 'Gain 14 Shield. Take 3 damage.', block: 14, selfDmg: 3, fx: 'none' }),
    templar: c({ name: "Templar's Oath", type: 'defense', rarity: 'epic', cost: 2, text: 'Gain 6 Shield and 2 Strength. Exhaust.', block: 6, strength: 2, exhaust: true, fx: 'none' }),
    // ---- Spells ----
    frostlance: c({ name: 'Frost Lance', type: 'spell', rarity: 'common', cost: 1, text: 'Deal 5 damage. Apply 2 Weak.', dmg: 5, weak: 2, fx: 'lightning' }),
    blizzard: c({ name: 'Blizzard', type: 'spell', rarity: 'rare', cost: 2, text: 'Deal 6 damage twice. Apply 1 Weak.', dmg: 6, hits: 2, weak: 1, fx: 'lightning' }),
    chainlightning: c({ name: 'Chain Lightning', type: 'spell', rarity: 'rare', cost: 2, text: 'Deal 4 damage 3 times.', dmg: 4, hits: 3, fx: 'lightning' }),
    inferno: c({ name: 'Inferno', type: 'spell', rarity: 'rare', cost: 2, text: 'Apply 6 Burn.', burn: 6, fx: 'fire' }),
    pyroclasm: c({ name: 'Pyroclasm', type: 'spell', rarity: 'epic', cost: 2, text: 'Deal 3 damage, plus 3 for each Burn on the foe.', dmg: 3, burnBonus: 3, fx: 'fire' }),
    wildfire: c({ name: 'Wildfire', type: 'spell', rarity: 'common', cost: 1, text: 'Apply 3 Burn. Draw 1 card.', burn: 3, draw: 1, fx: 'fire' }),
    manasurge: c({ name: 'Mana Surge', type: 'spell', rarity: 'rare', cost: 0, text: 'Gain 2 Energy. Exhaust.', energy: 2, exhaust: true, fx: 'none' }),
    arcanemissiles: c({ name: 'Arcane Missiles', type: 'spell', rarity: 'common', cost: 1, text: 'Deal 2 damage 3 times.', dmg: 2, hits: 3, fx: 'arcane' }),
    timewarp: c({ name: 'Time Warp', type: 'spell', rarity: 'legendary', cost: 3, text: 'Stun the foe. Draw 2 cards. Exhaust.', stun: true, draw: 2, exhaust: true, fx: 'arcane' }),
    healingrain: c({ name: 'Healing Rain', type: 'spell', rarity: 'rare', cost: 2, text: 'Heal 10. Exhaust.', heal: 10, exhaust: true, fx: 'none' }),
    rejuvenation: c({ name: 'Rejuvenation', type: 'spell', rarity: 'common', cost: 1, text: 'Gain 4 Regeneration.', regen: 4, fx: 'none' }),
    vampirictouch: c({ name: 'Vampiric Touch', type: 'spell', rarity: 'common', cost: 1, text: 'Deal 4 damage. Heal for the damage dealt.', dmg: 4, lifesteal: true, fx: 'arcane' }),
    hex: c({ name: 'Hex of Frailty', type: 'spell', rarity: 'rare', cost: 1, text: 'Apply 3 Vulnerable and 2 Weak.', vuln: 3, weak: 2, fx: 'arcane' }),
    starfall: c({ name: 'Starfall', type: 'spell', rarity: 'epic', cost: 3, text: 'Deal 5 damage 4 times.', dmg: 5, hits: 4, fx: 'arcane' }),
    scry: c({ name: 'Scrying Pool', type: 'spell', rarity: 'common', cost: 1, text: 'Draw 3 cards.', draw: 3, fx: 'none' }),
    meteor: c({ name: 'Meteor', type: 'spell', rarity: 'legendary', cost: 3, text: 'Deal 20 damage. Apply 4 Burn.', dmg: 20, burn: 4, fx: 'fire' }),
    phoenix: c({ name: 'Phoenix Feather', type: 'spell', rarity: 'legendary', cost: 2, text: 'Heal 15. Gain 2 Strength. Exhaust.', heal: 15, strength: 2, exhaust: true, fx: 'none' }),
    voidrift: c({ name: 'Void Rift', type: 'spell', rarity: 'epic', cost: 2, text: 'Deal 10 damage. Apply 2 Vulnerable.', dmg: 10, vuln: 2, fx: 'arcane' }),
  }).map(([id, d]) => [id, { id, ...d }]),
);

export const ALL_CARDS = Object.values(CARDS);

export const STARTING_DECK: CardId[] = [
  'strike', 'strike', 'strike', 'strike',
  'shieldwall', 'shieldwall', 'shieldwall',
  'ember', 'ember',
  'moonwell', 'insight', 'riposte',
];

/** Every card except the plain starters can be offered as a reward. */
export const REWARD_POOL: CardId[] = ALL_CARDS.map(c => c.id).filter(id => !['strike', 'shieldwall'].includes(id));

export const RARITY_WEIGHT: Record<Rarity, number> = { common: 55, rare: 30, epic: 12, legendary: 3 };
export const RARITY_LABEL: Record<Rarity, string> = { common: 'Common', rare: 'Rare', epic: 'Epic', legendary: 'Legendary' };

export const PLAYER_MAX_HP = 60;
export const ENERGY_PER_TURN = 3;
export const HAND_SIZE = 5;
export const HEAL_BETWEEN = 10;
export const FIGHTS_PER_ACT = 3;
export const TOTAL_FIGHTS = 9;
