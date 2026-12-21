import { createFileRoute } from '@tanstack/react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';
import { useGame, type SaveEvent } from '../game/useGame';
import { getMySave, saveProgress } from '../lib/saves.functions';
import { Battle } from '../components/Battle';
import { Dust } from '../components/Dust';
import { EndOverlay, SpoilsScreen, TitleScreen } from '../components/Screens';
import { StoryScreen } from '../components/StoryScreen';
import { TopControls } from '../components/TopControls';
import { CheatMenu } from '../components/CheatMenu';
import { InstallButton } from '../components/InstallButton';
import { AppBoot } from '../components/AppBoot';
import { useEffect } from 'react';
import { playMood, type Mood } from '../game/music';
import { DEFEAT, EPILOGUE } from '../game/lore';
import { ENEMIES } from '../game/enemies';

export const Route = createFileRoute('/')({
  ssr: false,
  head: () => ({ meta: [{ title: "Merlin's Chest — A Gothic Deck-Building Duel" }] }),
  component: Game,
});

function Game() {
  const { user } = Route.useRouteContext();
  const qc = useQueryClient();
  const saveQuery = useQuery({ queryKey: ['gameSaves', 'mine', user?.id ?? null], queryFn: () => getMySave(), enabled: Boolean(user) });
  const saver = useMutation({
    mutationFn: (e: SaveEvent) => saveProgress({ data: e }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['gameSaves'] }),
    onError: () => toast.error("Couldn't save your progress", { description: 'Your run continues; we will try again at the next chapter.' }),
  });
  const api = useGame(user ? e => saver.mutate(e) : undefined);
  const { g } = api;
  const foe = ENEMIES[g.route[g.encounter]];
  const mood: Mood = g.phase === 'title' ? 'title' : g.phase === 'defeat' || (g.phase === 'story' && g.story === DEFEAT) ? 'defeat'
    : g.phase === 'story' && g.story === EPILOGUE ? 'finale' : g.phase === 'story' ? 'story' : g.phase === 'spoils' || g.phase === 'victory' ? 'spoils'
    : foe?.boss ? 'boss' : (['act1', 'act2', 'act3'] as const)[Math.min(2, Math.floor(g.encounter / 3))];
  useEffect(() => { playMood(mood, Math.floor(g.encounter / 1) % 2); }, [mood, g.encounter]);
  const inBattle = g.phase === 'battle' || g.phase === 'victory' || g.phase === 'defeat';
  const save = saveQuery.data ?? null;
  const viewKey = g.phase === 'story' ? `story-${g.story.title}` : g.phase === 'title' || g.phase === 'spoils' ? g.phase : `battle-${g.encounter}`;

  return (
    <main className="mc-table relative h-[100dvh] w-full overflow-hidden">
      <div className="mc-backdrop" aria-hidden />
      <AnimatePresence mode="wait">
        <motion.div key={viewKey} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="relative h-full">
          {g.phase === 'title' && (
            <TitleScreen
              onStart={api.newRun}
              onResume={() => save && api.resumeRun(save)}
              signedIn={Boolean(user)}
              name={user?.firstName || user?.name || user?.email}
              save={save}
              loadingSave={saveQuery.isLoading}
            />
          )}
          {g.phase === 'story' && <StoryScreen chapter={g.story} onContinue={api.continueStory} />}
          {g.phase === 'spoils' && <SpoilsScreen g={g} onPick={api.pickReward} />}
          {inBattle && <Battle api={api} />}
        </motion.div>
      </AnimatePresence>
      <Dust />
      <TopControls />
      <CheatMenu api={api} />
      <InstallButton />
      <AppBoot />
      {(g.phase === 'victory' || g.phase === 'defeat') && (
        <EndOverlay g={g} won={g.phase === 'victory'} onAgain={api.newRun} onTitle={api.toTitle} />
      )}
    </main>
  );
}
