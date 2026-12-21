import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@project/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@project/components/ui/tabs';
import { CARDS, type CardId } from '../game/data';
import type { CardInst } from '../game/useGame';
import { GameCard } from './GameCard';

export type PileName = 'draw' | 'discard';

export function PileDialog({ open, tab, onTab, onClose, draw, discard }: {
  open: boolean; tab: PileName; onTab: (t: PileName) => void; onClose: () => void; draw: CardInst[]; discard: CardInst[];
}) {
  return (
    <Dialog open={open} onOpenChange={o => !o && onClose()}>
      <DialogContent className="mc-panel max-w-4xl border-primary/70 bg-popover">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl mc-gold-text">Your Piles</DialogTitle>
          <DialogDescription>The draw pile is shown in alphabetical order, so its shuffle stays secret.</DialogDescription>
        </DialogHeader>
        <Tabs value={tab} onValueChange={v => onTab(v as PileName)}>
          <TabsList>
            <TabsTrigger value="draw">Draw ({draw.length})</TabsTrigger>
            <TabsTrigger value="discard">Discard ({discard.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="draw"><PileGrid cards={draw} /></TabsContent>
          <TabsContent value="discard"><PileGrid cards={discard} /></TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

function PileGrid({ cards }: { cards: CardInst[] }) {
  const counts = new Map<CardId, number>();
  cards.forEach(c => counts.set(c.id, (counts.get(c.id) ?? 0) + 1));
  const rows = [...counts.entries()].sort((a, b) => CARDS[a[0]].name.localeCompare(CARDS[b[0]].name));
  if (rows.length === 0) {
    return <p className="py-12 text-center text-muted-foreground italic">This pile is empty.</p>;
  }
  return (
    <div className="max-h-[60vh] overflow-y-auto px-2 pt-4 pb-6">
      <div className="grid grid-cols-3 gap-5 sm:grid-cols-4 md:grid-cols-5">
        {rows.map(([id, n]) => (
          <div key={id} className="relative">
            <GameCard def={CARDS[id]} />
            {n > 1 && (
              <span className="absolute -top-2 -right-2 z-10 grid h-8 w-8 place-items-center rounded-full border-2 border-primary bg-background font-display font-bold text-primary">
                ×{n}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
