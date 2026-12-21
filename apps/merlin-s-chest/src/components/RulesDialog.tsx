import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@project/components/ui/dialog';

const RULES = [
  ['Energy', 'You gain 3 energy each turn. Each card costs the number on its cyan gem.'],
  ['Your turn', 'Draw 5 cards. Click a card or drag it onto the table to play it. End your turn when you are done.'],
  ['Shield', 'Shield absorbs damage before health. It fades at the start of your next turn.'],
  ['Burn', 'At the start of its turn, a burning fighter takes damage equal to its Burn, which then drops by 1.'],
  ['Stun', 'A stunned enemy skips its next action.'],
  ['Strength', 'Adds that much damage to every hit. Lasts the whole fight.'],
  ['Weak', 'A Weak fighter deals 25% less damage. Wears off by 1 each turn.'],
  ['Vulnerable', 'A Vulnerable fighter takes 50% more damage. Wears off by 1 each turn.'],
  ['Thorns', 'Deals damage back to whoever hits you. Fades at the start of your turn.'],
  ['Regen', 'Heals you at the start of each turn, then drops by 1.'],
  ['Exhaust', 'An Exhaust card is removed for the rest of the fight once played.'],
  ['Rarity', 'Cards come in Common, Rare, Epic and Legendary. Guardians always drop Rare or better.'],
  ['Intent', "The badge beside the enemy shows what it will do on its next turn."],
  ['The run', 'Three acts of three fights: two foes, then a Guardian. After each win you pick a new card and recover 10 health.'],
];

export function RulesDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="mc-panel max-w-lg border-primary/70 bg-popover">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl mc-gold-text">How to Play</DialogTitle>
          <DialogDescription>Spend your mana wisely and claim Merlin's Chest.</DialogDescription>
        </DialogHeader>
        <dl className="space-y-3">
          {RULES.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[88px_1fr] gap-3">
              <dt className="font-display text-sm font-bold text-primary">{k}</dt>
              <dd className="text-sm text-foreground/90">{v}</dd>
            </div>
          ))}
        </dl>
      </DialogContent>
    </Dialog>
  );
}
