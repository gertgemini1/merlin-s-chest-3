import { useMemo, useState } from 'react';
import { Input } from '@project/components/ui/input';
import { cn } from '@project/components/lib/utils';
import { ALL_CARDS, RARITY_LABEL, type CardType, type Rarity } from '../game/data';
import { ACT_NAMES, ENEMY_LIST, type EnemyDef } from '../game/enemies';
import { CHRONICLES } from '../game/lore';
import { EnemyPortrait } from '../game/portraits';
import { GameCard } from './GameCard';

function moveText(e: EnemyDef) {
  return e.pattern.map(p => {
    const bits = [
      p.dmg && `${p.dmg}${p.hits ? `×${p.hits}` : ''} damage`,
      p.block && `${p.block} Shield`,
      p.burn && `${p.burn} Burn`,
      p.weak && `${p.weak} Weak`,
      p.vuln && `${p.vuln} Vulnerable`,
      p.strength && `+${p.strength} Strength`,
      p.heal && `heal ${p.heal}`,
    ].filter(Boolean);
    return { label: p.label, text: bits.join(', ') };
  });
}

export function Bestiary() {
  const [sel, setSel] = useState(ENEMY_LIST[0].id);
  const e = ENEMY_LIST.find(x => x.id === sel)!;
  const lore = e.boss ? CHRONICLES.find(c => c.id === e.id)?.story ?? [] : e.lore;
  return (
    <div className="grid gap-5 md:grid-cols-[220px_1fr]">
      <div className="max-h-[60dvh] space-y-4 overflow-y-auto pr-1">
        {ACT_NAMES.map((act, i) => (
          <div key={act}>
            <div className="mb-1.5 font-display text-[11px] uppercase tracking-widest text-primary/80">Act {i + 1} · {act}</div>
            <div className="grid grid-cols-4 gap-1.5 md:grid-cols-3">
              {ENEMY_LIST.filter(x => x.act === i).map(x => (
                <button key={x.id} onClick={() => setSel(x.id)} title={x.name}
                  className={cn('mc-portrait aspect-square w-full text-sm transition', x.boss && 'ring-2 ring-destructive/70', sel === x.id ? 'scale-105 ring-2 ring-accent' : 'opacity-70 hover:opacity-100')}>
                  <EnemyPortrait id={x.id} />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="max-h-[60dvh] overflow-y-auto pr-2">
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="mc-portrait aspect-square w-40 shrink-0 self-center text-2xl sm:self-start"><EnemyPortrait id={e.id} /></div>
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-widest text-accent">{e.boss ? `Guardian · Act ${e.act + 1}` : `Act ${e.act + 1} · ${ACT_NAMES[e.act]}`}</div>
            <h3 className="font-display text-2xl font-bold mc-gold-text">{e.name}</h3>
            <div className="italic text-muted-foreground">{e.title}</div>
            <div className="mt-2 text-sm"><span className="font-bold text-destructive">{e.maxHp} HP</span></div>
            <ul className="mt-2 space-y-1 text-sm">
              {moveText(e).map((m, i) => (
                <li key={i}><span className="font-display text-primary">{m.label}</span><span className="text-muted-foreground"> · {m.text}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-foreground/90">
          {lore.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    </div>
  );
}

const TYPES: (CardType | 'all')[] = ['all', 'attack', 'defense', 'spell'];
const RARITIES: (Rarity | 'all')[] = ['all', 'common', 'rare', 'epic', 'legendary'];

export function CardCodex() {
  const [q, setQ] = useState('');
  const [type, setType] = useState<CardType | 'all'>('all');
  const [rarity, setRarity] = useState<Rarity | 'all'>('all');
  const cards = useMemo(
    () => ALL_CARDS.filter(c =>
      (type === 'all' || c.type === type) && (rarity === 'all' || c.rarity === rarity) &&
      (c.name + ' ' + c.text).toLowerCase().includes(q.toLowerCase())),
    [q, type, rarity],
  );
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search cards…" className="h-8 w-44" />
        <Pills<CardType | 'all'> value={type} options={TYPES} onChange={setType} label={t => (t === 'all' ? 'All types' : t[0].toUpperCase() + t.slice(1))} />
        <Pills<Rarity | 'all'> value={rarity} options={RARITIES} onChange={setRarity} label={r => (r === 'all' ? 'All rarities' : RARITY_LABEL[r])} />
        <span className="ml-auto text-xs text-muted-foreground">{cards.length} of {ALL_CARDS.length} cards</span>
      </div>
      <div className="max-h-[55dvh] overflow-y-auto px-2 pb-4 pt-3">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-6">
          {cards.map(c => <GameCard key={c.id} def={c} />)}
        </div>
        {cards.length === 0 && <p className="py-10 text-center italic text-muted-foreground">No cards match.</p>}
      </div>
    </div>
  );
}

function Pills<T extends string>({ value, options, onChange, label }: { value: T; options: T[]; onChange: (v: T) => void; label: (v: T) => string }) {
  return (
    <div className="flex flex-wrap gap-1">
      {options.map(o => (
        <button key={o} onClick={() => onChange(o)}
          className={cn('rounded-full border px-2.5 py-1 text-xs', value === o ? 'border-primary bg-primary/20 text-primary' : 'border-border text-muted-foreground hover:text-foreground')}>
          {label(o)}
        </button>
      ))}
    </div>
  );
}
