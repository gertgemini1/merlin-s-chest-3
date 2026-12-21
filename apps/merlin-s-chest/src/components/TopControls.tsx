import { useEffect, useState } from 'react';
import { BookOpen, LogIn, LogOut, Maximize, Minimize, ScrollText } from 'lucide-react';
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
  return (
    <div className="fixed right-3 top-2 z-[45] flex items-center gap-1.5">
      <IconBtn label="Chronicle" onClick={() => setChron(true)}><ScrollText className="h-4 w-4" /></IconBtn>
      <IconBtn label="Rules" onClick={() => setRules(true)}><BookOpen className="h-4 w-4" /></IconBtn>
      {user ? (
        <IconBtn label="Sign out" onClick={() => logout()}><LogOut className="h-4 w-4" /></IconBtn>
      ) : (
        <IconBtn label="Sign in to save" onClick={() => loginWithRedirect()}><LogIn className="h-4 w-4" /></IconBtn>
      )}
      <IconBtn label={fs.on ? 'Exit fullscreen' : 'Fullscreen'} onClick={fs.toggle}>
        {fs.on ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
      </IconBtn>
      <RulesDialog open={rules} onOpenChange={setRules} />
      <ChronicleDialog open={chron} onOpenChange={setChron} />
    </div>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} title={label} aria-label={label} className="mc-btn-ghost flex items-center gap-1.5 px-2.5 py-1.5 text-xs">
      {children}
      <span className="hidden lg:inline">{label}</span>
    </button>
  );
}
