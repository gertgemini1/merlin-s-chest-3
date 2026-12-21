import { useState } from 'react';
import { toast } from 'sonner';
import { Relic } from './Relic';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@project/components/ui/dialog';
import { CARDS } from '../game/data';
import type { GameApi, Game } from '../game/useGame';

const PASSWORD = 'VanDamage';
const rareIds = () => Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'common');
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

type Cheat = { name: string; run: (api: GameApi) => void; battle?: boolean };
const mod = (fn: (g: Game) => void): Cheat['run'] => api => api.cheat(fn);

const CHEATS: Cheat[] = [
  { name: 'Full heal', run: mod(g => { g.player.hp = g.player.maxHp; }) },
  { name: '+50 max HP', run: mod(g => { g.player.maxHp += 50; g.player.hp += 50; }) },
  { name: 'Godly shield (+99 Shield)', battle: true, run: mod(g => { g.player.block += 99; }) },
  { name: 'Unlimited energy (+10)', battle: true, run: mod(g => { g.energy += 10; }) },
  { name: '+5 Strength', run: mod(g => { g.player.strength += 5; }) },
  { name: '+5 Thorns', run: mod(g => { g.player.thorns += 5; }) },
  { name: '+5 Regen', run: mod(g => { g.player.regen += 5; }) },
  { name: 'Cleanse my debuffs', run: mod(g => { g.player.weak = 0; g.player.vuln = 0; g.player.burn = 0; g.player.stun = false; }) },
  { name: 'Draw 5 cards', battle: true, run: api => api.cheatDraw(5) },
  { name: 'Enemy to 1 HP', battle: true, run: mod(g => { g.enemy.hp = 1; g.enemy.block = 0; }) },
  { name: 'Strip enemy Shield', battle: true, run: mod(g => { g.enemy.block = 0; }) },
  { name: 'Stun the enemy', battle: true, run: mod(g => { g.enemy.stun = true; }) },
  { name: 'Set enemy ablaze (+20 Burn)', battle: true, run: mod(g => { g.enemy.burn += 20; }) },
  { name: 'Curse enemy (Weak & Vulnerable 5)', battle: true, run: mod(g => { g.enemy.weak += 5; g.enemy.vuln += 5; }) },
  { name: 'Halve enemy max HP', battle: true, run: mod(g => { g.enemy.maxHp = Math.ceil(g.enemy.maxHp / 2); g.enemy.hp = Math.min(g.enemy.hp, g.enemy.maxHp); }) },
  { name: 'Add a random rare card to hand', battle: true, run: api => api.cheat(g => { g.hand = [...g.hand, { uid: api.newUid(), id: pick(rareIds()) }]; }) },
  { name: 'Add 3 rare cards to deck', run: mod(g => { g.deck = [...g.deck, pick(rareIds()), pick(rareIds()), pick(rareIds())]; }) },
  { name: 'Remove all Strikes from deck', run: mod(g => { const rest = g.deck.filter(id => id !== 'strike'); if (rest.length >= 5) g.deck = rest; }) },
  { name: 'Skip to next encounter', run: api => api.cheatJump(api.g.encounter + 1) },
  { name: 'Jump to final boss', run: api => api.cheatJump(Number.MAX_SAFE_INTEGER) },
];

export function CheatMenu({ api }: { api: GameApi }) {
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const inBattle = api.g.phase === 'battle';

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Cheats" className="fixed bottom-3 left-3 z-50 rounded-full p-2 opacity-40 transition hover:opacity-100">
        <Relic name="wand" />
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85dvh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-deco text-2xl mc-gold-text">Forbidden Grimoire</DialogTitle>
            <DialogDescription>{unlocked ? 'Twenty forbidden incantations. Use them wisely… or not.' : 'Speak the word of power.'}</DialogDescription>
          </DialogHeader>
          {!unlocked ? (
            <form className="flex gap-2" onSubmit={e => { e.preventDefault(); if (pw === PASSWORD) setUnlocked(true); else toast.error('The grimoire stays sealed.'); setPw(''); }}>
              <Input type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="Password" autoFocus />
              <Button type="submit">Unlock</Button>
            </form>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CHEATS.map(c => {
                const disabled = (c.battle && !inBattle) || api.g.phase === 'title';
                return (
                  <Button key={c.name} variant="outline" size="sm" disabled={disabled} className="h-auto justify-start whitespace-normal py-2 text-left"
                    onClick={() => { c.run(api); toast.success(c.name); }}>
                    {c.name}
                  </Button>
                );
              })}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
