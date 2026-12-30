import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

const cycle = [
  { label: 'Inhale', seconds: 4 },
  { label: 'Hold', seconds: 7 },
  { label: 'Exhale', seconds: 8 },
];

export function BreathingCircle() {
  const [active, setActive] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const phaseIndex = Math.floor((elapsed % 19) < 4 ? 0 : (elapsed % 19) < 11 ? 1 : 2);
  const within = elapsed % 19;
  const remaining = phaseIndex === 0 ? 4 - within : phaseIndex === 1 ? 11 - within : 19 - within;
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [active]);
  return (
    <div className="glass-card" style={{ padding: 22, textAlign: 'center' }}>
      <h3 className="section-title">4–7–8 breathing</h3>
      <p className="muted">Follow a gentle rhythm. Stop whenever you need.</p>
      <div className={`breath-circle${active ? ' breathing' : ''}`} aria-live="polite">
        <div><strong>{active ? cycle[phaseIndex].label : 'Breathe'}</strong>{active && <div>{remaining}s</div>}</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
        <button type="button" className="tactile" style={{ padding: '10px 20px' }} onClick={() => setActive((value) => !value)}>{active ? <><Pause size={16} /> Pause</> : <><Play size={16} /> {elapsed ? 'Resume' : 'Start'}</>}</button>
        <button type="button" className="soft-button" aria-label="Reset breathing timer" onClick={() => { setActive(false); setElapsed(0); }}><RotateCcw size={17} /></button>
      </div>
    </div>
  );
}
