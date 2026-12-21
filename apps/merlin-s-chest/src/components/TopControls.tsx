import { useEffect, useState } from 'react';
import { Relic } from './Relic';
import { isMuted, setMuted, unlockAudio } from '../game/sfx';
import { isMusicOff, setMusicOff } from '../game/music';
import { isNarratorOff, setNarratorOff } from '../game/narrator';
import { useRouteContext } from '@tanstack/react-router';
import { loginWithRedirect, logout } from 'zitejs/auth';
import { ChronicleDialog } from './ChronicleDialog';
import { RulesDialog } from './RulesDialog';

function useFullscreen() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const h = () => setOn(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', h);
    return () => document.removeEventListener('fullscreenchange', h);
  }, []);
  const toggle = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.().catch(() => {});
  };
  return { on, toggle };
}

export function TopControls() {
  const { user } = useRouteContext({ from: '__root__' });
  const fs = useFullscreen();
  const [rules, setRules] = useState(false);
  const [chron, setChron] = useState(false);
  const [muted, setMutedState] = useState(false);
  const [musicOff, setMusicOffState] = useState(false);
  const [narrOff, setNarrOff] = useState(false);
  useEffect(() => { setMutedState(isMuted()); setMusicOffState(isMusicOff()); setNarrOff(isNarratorOff()); }, []);
  const toggleSound = () => { const m = !muted; setMuted(m); setMutedState(m); if (!m) unlockAudio(); };
  return (
    <div className="fixed right-3 top-2 z-[45] flex items-center gap-1.5">
      <IconBtn label={muted ? 'Sound off' : 'Sound on'} onClick={toggleSound}><Relic name="crystal" className={muted ? 'opacity-30 grayscale' : undefined} /></IconBtn>
      <IconBtn label={musicOff ? 'Music off' : 'Music on'} onClick={() => { setMusicOff(!musicOff); setMusicOffState(!musicOff); }}><Relic name="hourglass" className={musicOff ? 'opacity-30 grayscale' : undefined} /></IconBtn>
      <IconBtn label={narrOff ? 'Narrator off' : 'Narrator on'} onClick={() => { setNarratorOff(!narrOff); setNarrOff(!narrOff); }}><Relic name="letter" className={narrOff ? 'opacity-30 grayscale' : undefined} /></IconBtn>
      <IconBtn label="Chronicle" onClick={() => setChron(true)}><Relic name="scroll" /></IconBtn>
      <IconBtn label="Rules" onClick={() => setRules(true)}><Relic name="book" /></IconBtn>
      {user ? (
        <IconBtn label="Sign out" onClick={() => logout()}><Relic name="door" /></IconBtn>
      ) : (
        <IconBtn label="Sign in to save" onClick={() => loginWithRedirect()}><Relic name="key" /></IconBtn>
      )}
      <IconBtn label={fs.on ? 'Exit fullscreen' : 'Fullscreen'} onClick={fs.toggle}>
        <Relic name="orb" className={fs.on ? 'opacity-70' : undefined} />
      </IconBtn>
      <RulesDialog open={rules} onOpenChange={setRules} />
      <ChronicleDialog open={chron} onOpenChange={setChron} />
    </div>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} title={label} aria-label={label} className="mc-btn-ghost flex items-center gap-2 px-2 py-1 text-[11px]">
      {children}
      <span className="hidden lg:inline">{label}</span>
    </button>
  );
}
