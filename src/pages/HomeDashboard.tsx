import { useState } from 'react';
import { CalendarPlus, Droplets, Moon, Plus, Minus, NotebookPen, Heart, Sparkles, Flower2 } from 'lucide-react';
import { useAppData } from '../context/AppContext';
import { CycleOrb3D } from '../components/CycleOrb3D';
import { getNextPeriodDate, getPhase, getCycleDay, dateKey, daysBetween } from '../utils/cycleMath';
import { foodTips, phaseNames, yogaPoses, remedies } from '../data/wellnessData';
import { exportPeriodCalendar } from '../utils/calendarExport';
import type { DailyEntry } from '../types/rituchakra';
import type { ScreenName } from '../components/BottomNav';

const today = dateKey(new Date());
const emptyEntry = (date: string): DailyEntry => ({ date, moods: [], symptoms: {}, note: '', waterGlasses: 0, sleepHours: 0, medsTaken: [] });

export function HomeDashboard({ onNavigate, onBreathe }: { onNavigate: (screen: ScreenName) => void; onBreathe: () => void }) {
  const { periods, entries, settings, setData } = useAppData();
  const entry = entries[today] ?? emptyEntry(today);
  const [notice, setNotice] = useState('');
  const cycleDay = getCycleDay(periods, settings.avgCycleLength);
  const phase = getPhase(cycleDay, settings.avgPeriodLength, settings.avgCycleLength);
  const nextDate = getNextPeriodDate(periods, settings.avgCycleLength);
  const daysUntil = daysBetween(today, nextDate);
  const dateLabel = new Date().toLocaleDateString(undefined, { weekday:'long', month:'long', day:'numeric' });
  const updateEntry = (patch: Partial<DailyEntry>) => setData((state) => ({ ...state, entries: { ...state.entries, [today]: { ...(state.entries[today] ?? emptyEntry(today)), ...patch } } }));
  const adjust = (key: 'waterGlasses'|'sleepHours', amount: number) => updateEntry({ [key]: Math.max(0, Math.min(key === 'waterGlasses' ? 20 : 24, Number((entry[key] + amount).toFixed(1)))) });
  const toggleMed = (med: string) => updateEntry({ medsTaken: entry.medsTaken.includes(med) ? entry.medsTaken.filter((item) => item !== med) : [...entry.medsTaken, med] });
  return <div className="page-grid">
    <header className="home-masthead">
      <div className="brand-lockup"><div className="brand-mark"><Flower2 size={26}/></div><div><div className="brand-name">RituChakra</div><div className="brand-tagline">Your calm, private cycle companion</div></div></div>
      <button className="soft-button theme-orbit" title="Cycle theme" aria-label="Cycle theme" onClick={() => setData((state) => ({ ...state, settings:{ ...state.settings, theme: ({rose:'lavender',lavender:'sage',sage:'dark',dark:'rose'} as const)[state.settings.theme] } }))}><Sparkles size={18}/></button>
      <div className="home-welcome"><p className="muted" style={{ margin:'0 0 5px' }}>{dateLabel}</p><h1>Welcome to your softer space.</h1><p className="muted">A little care for every phase of your cycle.</p></div>
    </header>
    <div className="page-grid two">
      <CycleOrb3D periods={periods} cycleLength={settings.avgCycleLength} periodLength={settings.avgPeriodLength}/>
      <section className="glass-card" style={{ padding:24, display:'flex', flexDirection:'column', justifyContent:'center' }}>
        <div className="pill" style={{ alignSelf:'flex-start', marginBottom:14 }}>{daysUntil <= 3 ? 'Coming soon' : 'Cycle forecast'}</div>
        <h2 style={{ margin:'0 0 8px', fontSize:'1.55rem' }}>Next period expected around {new Date(`${nextDate}T00:00:00`).toLocaleDateString(undefined,{month:'long',day:'numeric'})}</h2>
        <p className="muted" style={{ marginTop:0 }}>{daysUntil === 0 ? 'Expected today' : `In ${daysUntil} day${daysUntil === 1 ? '' : 's'}`} · Estimates may vary.</p>
        <button className="soft-button" style={{ alignSelf:'flex-start', display:'flex', gap:8, alignItems:'center' }} onClick={() => { exportPeriodCalendar(periods,nextDate,settings.avgPeriodLength); setNotice('Calendar reminder downloaded.'); }}><CalendarPlus size={17}/> Add to phone calendar</button>
        {notice && <small className="muted" role="status">{notice}</small>}
      </section>
    </div>
    <section>
      <h2 className="section-title">Your daily check-in</h2><p className="muted" style={{ marginTop:0 }}>Small steps, just for you.</p>
      <div className="page-grid three">
        <div className="glass-card" style={{ padding:18 }}>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center' }}><strong><Droplets size={18} className="accent"/> Hydration</strong><span>{entry.waterGlasses}/8</span></div>
          <div style={{ height:9,borderRadius:99,background:'var(--accent-soft)',margin:'15px 0',overflow:'hidden' }}><div style={{ height:'100%',width:`${Math.min(100,entry.waterGlasses/8*100)}%`,background:'var(--accent)',transition:'width .3s' }}/></div>
          <div style={{ display:'flex',justifyContent:'space-between' }}><button className="soft-button" aria-label="Remove glass of water" onClick={() => adjust('waterGlasses',-1)}><Minus size={16}/></button><button className="tactile" style={{ padding:'8px 13px' }} onClick={() => adjust('waterGlasses',1)}><Plus size={16}/> glass</button></div>
        </div>
        <div className="glass-card" style={{ padding:18 }}>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center' }}><strong><Moon size={18} className="accent"/> Sleep</strong><span>{entry.sleepHours.toFixed(1)} hrs</span></div>
          <input aria-label="Sleep hours" className="range" type="range" min="0" max="14" step=".5" value={entry.sleepHours} onChange={(event) => adjust('sleepHours',Number(event.target.value)-entry.sleepHours)} style={{ margin:'20px 0' }}/>
          <div style={{ display:'flex',justifyContent:'space-between' }}><button className="soft-button" aria-label="Decrease sleep by half hour" onClick={() => adjust('sleepHours',-.5)}><Minus size={16}/></button><button className="soft-button" aria-label="Increase sleep by half hour" onClick={() => adjust('sleepHours',.5)}><Plus size={16}/></button></div>
        </div>
        <div className="glass-card" style={{ padding:18 }}>
          <strong>Supplements & meds</strong>{settings.customMeds.length?<div style={{ display:'flex',flexWrap:'wrap',gap:7,marginTop:12 }}>{settings.customMeds.map((med) => <button key={med} className={`soft-button${entry.medsTaken.includes(med) ? ' tab-active' : ''}`} style={{ padding:'7px 10px',fontSize:'.82rem' }} onClick={() => toggleMed(med)} aria-pressed={entry.medsTaken.includes(med)}>{med}</button>)}</div>:<p className="muted">Add check-off options in Settings.</p>}
        </div>
      </div>
    </section>
    <section className="glass-card" style={{ padding:22 }}>
      <div style={{ display:'flex',alignItems:'center',gap:8 }}><Heart size={20} className="accent"/><h2 className="section-title" style={{ margin:0 }}>Today's gentle guide · {phaseNames[phase]}</h2></div>
      <div className="page-grid three" style={{ marginTop:16 }}>
        <div><strong>Food for you</strong><p className="muted">{foodTips[phase].eat[0]} — pair iron-rich foods with vitamin C.</p></div>
        <div><strong>A little movement</strong><p className="muted">{yogaPoses[phase === 'menstrual' ? 0 : 1].name}: {yogaPoses[phase === 'menstrual' ? 0 : 1].benefit}</p></div>
        <div><strong>Comfort tip</strong><p className="muted">{remedies[phase === 'menstrual' ? 0 : 2].description}</p></div>
      </div>
    </section>
    <section style={{ display:'flex',gap:10,flexWrap:'wrap' }}>
      <button className="tactile" style={{ padding:'11px 18px' }} onClick={() => onNavigate('calendar')}><CalendarPlus size={17}/> Log period</button>
      <button className="soft-button" onClick={() => onNavigate('log')}><NotebookPen size={17}/> Log mood</button>
      <button className="soft-button" onClick={onBreathe}>4–7–8 breathe</button>
    </section>
  </div>;
}
