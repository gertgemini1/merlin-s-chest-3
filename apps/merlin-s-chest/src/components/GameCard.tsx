import { cn } from '@project/components/lib/utils';
import { CardArt, HeartIcon, ShieldIcon, SwordIcon } from '../game/art';
import { RARITY_LABEL, type CardDef } from '../game/data';

const TYPE_LABEL = { attack: 'Attack', defense: 'Defense', spell: 'Spell' } as const;

export function GameCard({ def, dim, glow, className }: { def: CardDef; dim?: boolean; glow?: boolean; className?: string }) {
  return (
    <div className={cn('mc-card', `mc-${def.type}`, `mc-r-${def.rarity}`, dim && 'mc-dim', glow && 'mc-glow', className)}>
      <div className="mc-card-inner">
        <div className="mc-banner">{def.name}</div>
        <div className="mc-art"><CardArt id={def.id} /></div>
        <div className="mc-type"><span className="mc-rarity">{RARITY_LABEL[def.rarity]}</span> · {TYPE_LABEL[def.type]}{def.exhaust ? ' · Exhaust' : ''}</div>
        <p className="mc-text">{def.text}</p>
      </div>
      <div className="mc-gem"><i /><b>{def.cost}</b></div>
      {def.dmg !== undefined && (
        <div className="mc-badge mc-badge-atk"><SwordIcon /><span>{def.dmg}</span></div>
      )}
      {def.block !== undefined ? (
        <div className="mc-badge mc-badge-def"><ShieldIcon /><span>{def.block}</span></div>
      ) : def.heal !== undefined ? (
        <div className="mc-badge mc-badge-heal"><HeartIcon /><span>{def.heal}</span></div>
      ) : null}
    </div>
  );
}

export function CardBack({ className }: { className?: string }) {
  return <div className={cn('mc-card-back', className)}><div /></div>;
}
