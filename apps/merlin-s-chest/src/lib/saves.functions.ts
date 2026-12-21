import { z } from 'zod';
import { publicFn, signedInFn } from 'zitejs/start';
import { zite } from 'zitejs/db';
import { CARDS, type CardId } from '../game/data';

export interface SaveView {
  runInProgress: boolean;
  encounter: number;
  health: number;
  deck: CardId[];
  route: string[];
  turns: number;
  dealt: number;
  runsWon: number;
  runsPlayed: number;
}

/** The Deck field holds JSON: { deck, route } (older saves hold just the deck array). */
function parseDeck(raw?: string | null): { deck: CardId[]; route: string[] } {
  try {
    const v = JSON.parse(raw ?? '[]');
    const deck: unknown[] = Array.isArray(v) ? v : Array.isArray(v?.deck) ? v.deck : [];
    const route: unknown[] = Array.isArray(v?.route) ? v.route : [];
    return {
      deck: deck.filter((id): id is CardId => typeof id === 'string' && id in CARDS),
      route: route.filter((id): id is string => typeof id === 'string'),
    };
  } catch {
    return { deck: [], route: [] };
  }
}

export const getMySave = publicFn({ method: 'GET', description: "Loads the signed-in player's saved run and record" }).handler(
  async ({ context }): Promise<SaveView | null> => {
    if (!context.user) return null;
    const rec = await zite.gameSaves.findOne({ filters: { player: context.user.id } });
    if (!rec) return null;
    return {
      runInProgress: Boolean(rec.runInProgress),
      encounter: rec.encounter ?? 0,
      health: rec.health ?? 50,
      ...parseDeck(rec.deck),
      turns: rec.turnsTaken ?? 0,
      dealt: rec.damageDealt ?? 0,
      runsWon: rec.runsWon ?? 0,
      runsPlayed: rec.runsPlayed ?? 0,
    };
  },
);

export const saveProgress = signedInFn({ method: 'POST', description: "Saves the signed-in player's run progress" })
  .validator(
    z.object({
      event: z.enum(['start', 'progress', 'won', 'lost']),
      encounter: z.number().int().min(0).max(8),
      health: z.number().int().min(0).max(999),
      deck: z.array(z.string()).max(80),
      route: z.array(z.string()).max(9),
      turns: z.number().int().min(0),
      dealt: z.number().int().min(0),
    }),
  )
  .handler(async ({ data, context }) => {
    const existing = await zite.gameSaves.findOne({ filters: { player: context.user.id } });
    const deck = data.deck.filter(id => id in CARDS);
    await zite.gameSaves.bulkCreate({
      matchOn: ['player'],
      records: [
        {
          player: context.user.id,
          runInProgress: data.event === 'start' || data.event === 'progress',
          encounter: data.encounter,
          health: data.health,
          deck: JSON.stringify({ deck, route: data.route }),
          turnsTaken: data.turns,
          damageDealt: data.dealt,
          runsWon: (existing?.runsWon ?? 0) + (data.event === 'won' ? 1 : 0),
          runsPlayed: (existing?.runsPlayed ?? 0) + (data.event === 'start' ? 1 : 0),
        },
      ],
    });
    return { ok: true };
  });
