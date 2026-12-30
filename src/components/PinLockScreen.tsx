import { useState } from 'react';
import { Heart } from 'lucide-react';

export async function hashPin(pin: string): Promise<string> {
  const bytes = new TextEncoder().encode(pin);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function PinLockScreen({ onUnlock }: { onUnlock: (pin: string) => Promise<boolean> }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const enter = async (digit: string) => {
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === 4) {
      const valid = await onUnlock(next);
      if (!valid) { setError(true); window.setTimeout(() => { setPin(''); setError(false); }, 500); }
    }
  };
  return <main className="app-shell" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
    <section className="glass-card" style={{ padding: 28, textAlign: 'center', width: 'min(100%,360px)' }}>
      <Heart size={30} className="accent" fill="currentColor" /><h1>Welcome back</h1><p className="muted">Enter your 4-digit passcode</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, margin: '22px 0' }} aria-label={`${pin.length} of 4 digits entered`}>{[0,1,2,3].map((n) => <i key={n} className={`pin-dot${pin.length > n ? ' filled' : ''}`} />)}</div>
      {error && <p role="alert" style={{ color: '#c34b62' }}>That code didn’t match. Try again.</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>{['1','2','3','4','5','6','7','8','9','⌫','0',''].map((digit, i) => <button key={i} className="soft-button" style={{ minHeight: 52, visibility: digit ? 'visible' : 'hidden' }} onClick={() => digit === '⌫' ? setPin((value) => value.slice(0,-1)) : digit ? void enter(digit) : undefined}>{digit}</button>)}</div>
    </section>
  </main>;
}
