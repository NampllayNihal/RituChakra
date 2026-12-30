import { CalendarDays, HeartHandshake, Home, NotebookPen, Settings } from 'lucide-react';

export type ScreenName = 'home' | 'calendar' | 'log' | 'relief' | 'settings';
const tabs = [
  { id: 'home', title: 'Home', Icon: Home },
  { id: 'calendar', title: 'Calendar', Icon: CalendarDays },
  { id: 'log', title: 'Log', Icon: NotebookPen },
  { id: 'relief', title: 'Relief', Icon: HeartHandshake },
  { id: 'settings', title: 'Settings', Icon: Settings },
] as const;

export function BottomNav({ active, onChange }: { active: ScreenName; onChange: (screen: ScreenName) => void }) {
  return <nav className="nav-dock no-print" aria-label="Main navigation">{tabs.map(({ id, title, Icon }) => <button key={id} type="button" className={`nav-item${active === id ? ' active' : ''}`} aria-current={active === id ? 'page' : undefined} onClick={() => onChange(id)}><Icon size={19} /><span>{title}</span></button>)}</nav>;
}
