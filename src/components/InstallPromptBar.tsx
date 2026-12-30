import { useEffect, useState } from 'react';
import { Flower2 } from 'lucide-react';

interface InstallEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function InstallPromptBar({ onHome }: { onHome: boolean }) {
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);
  const [iosTip, setIosTip] = useState(false);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) return;
    const ua = navigator.userAgent;
    const ios = /iPad|iPhone|iPod/.test(ua) && !('MSStream' in window);
    setIosTip(ios);
    setVisible(true);
    const beforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallEvent);
      setError('');
      setVisible(true);
    };
    const installed = () => setVisible(false);
    window.addEventListener('beforeinstallprompt', beforeInstall);
    window.addEventListener('appinstalled', installed);
    return () => {
      window.removeEventListener('beforeinstallprompt', beforeInstall);
      window.removeEventListener('appinstalled', installed);
    };
  }, []);
  const dismiss = () => {
    setVisible(false);
    setError('');
  };
  const install = async () => {
    if (!installEvent) {
      setError(iosTip
        ? 'On iPhone or iPad: tap Share, then choose “Add to Home Screen”.'
        : /Android/i.test(navigator.userAgent)
          ? 'Open your browser menu and choose “Install app” or “Add to Home screen”.'
          : 'Open your browser menu and choose “Install RituChakra” or “Install this site as an app”, if available.');
      return;
    }
    setError('');
    try {
      await installEvent.prompt();
      const choice = await installEvent.userChoice;
      setVisible(false);
      if (choice.outcome === 'dismissed') dismiss();
      setInstallEvent(null);
    } catch (installError) {
      console.error('Unable to open the RituChakra install prompt.', installError);
      setError('The install prompt could not be opened. Please try again later.');
      setInstallEvent(null);
    }
  };
  if (!onHome || !visible) return null;
  return (
    <div className="glass-card install-banner" role="region" aria-label="Install RituChakra">
      <div className="install-app-icon"><Flower2 size={26}/></div>
      <div className="install-copy">
        <strong>Install RituChakra on your device</strong>
        <span>{iosTip ? 'Tap Share, then Add to Home Screen for quick access.' : installEvent ? 'Keep your cycle companion close, with private offline access.' : 'Use your browser menu to install the app or add it to your home screen.'}</span>
        {error&&<small role="alert">{error}</small>}
      </div>
      <div className="install-actions">
        <button type="button" className="tactile" onClick={()=>void install()}>Install</button>
        <button type="button" className="soft-button" onClick={dismiss}>Not now</button>
      </div>
    </div>
  );
}
