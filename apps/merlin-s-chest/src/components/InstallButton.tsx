import { useEffect, useState } from 'react';
import { Relic } from './Relic';
import { toast } from 'sonner';

type PromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function InstallButton() {
  const [evt, setEvt] = useState<PromptEvent | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone;
    const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (standalone || !mobile) return;
    setShow(true);
    const onPrompt = (e: Event) => { e.preventDefault(); setEvt(e as PromptEvent); };
    const onInstalled = () => setShow(false);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => { window.removeEventListener('beforeinstallprompt', onPrompt); window.removeEventListener('appinstalled', onInstalled); };
  }, []);

  if (!show) return null;

  const install = async () => {
    if (evt) {
      await evt.prompt();
      const { outcome } = await evt.userChoice;
      if (outcome === 'accepted') setShow(false);
      setEvt(null);
    } else if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      toast('Install on iPhone', { description: 'Tap the Share button, then "Add to Home Screen".' });
    } else {
      toast('Install the game', { description: 'Open your browser menu and choose "Install app" or "Add to Home screen".' });
    }
  };

  return (
    <button onClick={install} className="mc-btn-ghost fixed bottom-3 right-3 z-50 flex items-center gap-2 px-3 py-1.5 text-[11px]">
      <Relic name="potion" /> Install
    </button>
  );
}
