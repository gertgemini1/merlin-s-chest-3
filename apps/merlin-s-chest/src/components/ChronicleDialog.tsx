import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@project/components/ui/dialog';
import { cn } from '@project/components/lib/utils';
import { CHRONICLES, type Chronicle } from '../game/lore';
import { EnemyPortrait, PlayerPortrait } from '../game/portraits';
import { MerlinPortrait } from '../game/scenes';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@project/components/ui/tabs';
import { Bestiary, CardCodex } from './Codex';

function Portrait({ id }: { id: Chronicle['id'] }) {
  if (id === 'apprentice') return <PlayerPortrait />;
  if (id === 'merlin') return <MerlinPortrait />;
  return <EnemyPortrait id={id} />;
}

export function ChronicleDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [sel, setSel] = useState<Chronicle['id']>('apprentice');
  const c = CHRONICLES.find(x => x.id === sel)!;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="mc-panel max-h-[92dvh] max-w-5xl overflow-hidden border-primary/70 bg-popover p-0">
        <DialogHeader className="px-6 pt-6">
          <DialogTitle className="font-display text-2xl mc-gold-text">The Chronicle of Carreg Ddu</DialogTitle>
          <DialogDescription>The lives behind the faces at the table, every foe in the dark, and every card in the chest.</DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="heroes" className="px-0">
          <TabsList className="mx-6">
            <TabsTrigger value="heroes">Heroes & Guardians</TabsTrigger>
            <TabsTrigger value="bestiary">Bestiary (33)</TabsTrigger>
            <TabsTrigger value="codex">Card Codex (60)</TabsTrigger>
          </TabsList>
          <TabsContent value="bestiary" className="px-6 pb-6"><Bestiary /></TabsContent>
          <TabsContent value="codex" className="px-6 pb-6"><CardCodex /></TabsContent>
          <TabsContent value="heroes">
        <div className="flex gap-3 overflow-x-auto px-6 pb-2">
          {CHRONICLES.map(x => (
            <button key={x.id} onClick={() => setSel(x.id)} className={cn('flex shrink-0 flex-col items-center gap-1 rounded-lg p-1.5 transition', sel === x.id ? 'bg-primary/15' : 'opacity-60 hover:opacity-100')}>
              <div className={cn('mc-portrait h-14 w-14', sel === x.id && 'ring-2 ring-accent')}><Portrait id={x.id} /></div>
              <span className="max-w-[80px] truncate text-[11px] font-display">{x.name.replace('The ', '')}</span>
            </button>
          ))}
        </div>
        <div className="grid max-h-[56dvh] gap-6 overflow-y-auto px-6 pb-8 md:grid-cols-[260px_1fr]">
          <div className="md:sticky md:top-0 md:self-start">
            <div className="overflow-hidden rounded-xl border-2 border-primary shadow-[0_0_30px_rgba(212,175,55,0.25)]">
              <div className="aspect-square"><Portrait id={c.id} /></div>
            </div>
            <div className="mt-3 text-center">
              <div className="font-display text-xl font-bold mc-gold-text">{c.name}</div>
              <div className="text-sm italic text-muted-foreground">{c.epithet}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-accent">{c.role}</div>
            </div>
          </div>
          <article className="space-y-4 text-[15px] leading-relaxed text-foreground/90">
            <blockquote className="border-l-2 border-accent pl-4 font-display text-lg italic text-primary">{c.quote}</blockquote>
            {c.story.map((p, i) => (
              <p key={i} className={i === 0 ? 'first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-5xl first-letter:leading-none first-letter:text-primary' : ''}>{p}</p>
            ))}
          </article>
        </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
