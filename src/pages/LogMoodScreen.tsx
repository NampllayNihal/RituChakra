import { useEffect, useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useAppData } from '../context/AppContext';
import { moods, phaseNames, symptoms } from '../data/wellnessData';
import { dateKey, daysBetween, getPhase } from '../utils/cycleMath';
import type { DailyEntry } from '../types/rituchakra';

const blank = (date: string): DailyEntry => ({ date, moods:[], symptoms:{}, note:'', waterGlasses:0, sleepHours:0, medsTaken:[] });

export function LogMoodScreen({initialDate}:{initialDate:string}) {
  const { periods, entries, settings, setData } = useAppData();
  const [date, setDate] = useState(initialDate);
  useEffect(()=>setDate(initialDate),[initialDate]);
  const entry = entries[date] ?? blank(date);
  const update = (patch: Partial<DailyEntry>) => setData((state)=>({ ...state, entries:{...state.entries,[date]:{...(state.entries[date]??blank(date)),...patch}} }));
  const insights = useMemo(() => {
    const moodCounts: Record<string,Record<string,number>> = {};
    const symptomCounts: Record<string,number> = {};
    Object.values(entries).forEach((item) => {
      const closest = [...periods].filter((period)=>period.startDate<=item.date).sort((a,b)=>b.startDate.localeCompare(a.startDate))[0];
      if (!closest) return;
      const day = ((daysBetween(closest.startDate,item.date)%settings.avgCycleLength)+settings.avgCycleLength)%settings.avgCycleLength+1;
      const phase = getPhase(day,settings.avgPeriodLength,settings.avgCycleLength);
      moodCounts[phase] ??= {};
      item.moods.forEach((mood)=>{moodCounts[phase][mood]=(moodCounts[phase][mood]??0)+1;});
      Object.keys(item.symptoms).forEach((symptom)=>{symptomCounts[symptom]=(symptomCounts[symptom]??0)+1;});
    });
    const best = Object.entries(moodCounts).flatMap(([phase,counts])=>Object.entries(counts).map(([mood,count])=>({phase,mood,count}))).sort((a,b)=>b.count-a.count)[0];
    const topSymptom = Object.entries(symptomCounts).sort((a,b)=>b[1]-a[1])[0];
    return {best,topSymptom};
  },[entries,periods,settings.avgCycleLength,settings.avgPeriodLength]);
  const toggleMood = (mood:string) => update({moods:entry.moods.includes(mood)?entry.moods.filter((item)=>item!==mood):[...entry.moods,mood]});
  const toggleSymptom = (symptom:string) => {
    const next={...entry.symptoms};
    if (symptom in next) delete next[symptom]; else next[symptom]=1;
    update({symptoms:next});
  };
  return <div className="page-grid">
    <header><p className="muted" style={{margin:'0 0 4px'}}>A private check-in, saved on this device</p><h1 style={{margin:0}}>Mood & body log</h1><span className="pill" style={{display:'inline-block',marginTop:10}}>Viewing {new Date(`${date}T00:00:00`).toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</span></header>
    <section className="glass-card" style={{padding:20}}>
      <label htmlFor="log-date"><strong>Choose a day</strong></label><input id="log-date" type="date" className="soft-button" style={{display:'block',marginTop:8}} value={date} max={dateKey(new Date())} onChange={(event)=>setDate(event.target.value)}/>
    </section>
    <section className="glass-card" style={{padding:22}}>
      <h2 className="section-title">How are you feeling?</h2><p className="muted">Pick any that fit. There’s no right answer.</p>
      <div style={{display:'flex',gap:9,flexWrap:'wrap'}}>{moods.map((mood)=>{const emoji:Record<string,string>={Happy:'☀️',Calm:'🌿',Tired:'🌙',Irritable:'🌧️',Anxious:'🫧',Emotional:'💗',Energetic:'✨',Low:'☁️'};return <button key={mood} aria-pressed={entry.moods.includes(mood)} className={`soft-button${entry.moods.includes(mood)?' tab-active':''}`} onClick={()=>toggleMood(mood)}>{emoji[mood]} {mood}</button>;})}</div>
    </section>
    <section className="glass-card" style={{padding:22}}>
      <h2 className="section-title">Body & symptom check-in</h2><p className="muted">Choose any symptoms and set a gentle 1–5 intensity.</p>
      <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:15}}>{symptoms.map((symptom)=><button key={symptom} className={`soft-button${symptom in entry.symptoms?' tab-active':''}`} aria-pressed={symptom in entry.symptoms} onClick={()=>toggleSymptom(symptom)}>{symptom}</button>)}</div>
      {Object.entries(entry.symptoms).map(([symptom,intensity])=><label key={symptom} style={{display:'grid',gridTemplateColumns:'minmax(120px,1fr) 2fr 28px',gap:12,alignItems:'center',padding:'8px 0'}}><span>{symptom}</span><input className="range" type="range" min="1" max="5" step="1" value={intensity} aria-label={`${symptom} severity`} onChange={(event)=>update({symptoms:{...entry.symptoms,[symptom]:Number(event.target.value)}})}/><strong>{intensity}</strong></label>)}
    </section>
    <section className="glass-card" style={{padding:22}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><h2 className="section-title">A note to yourself</h2><span className="muted" style={{fontSize:'.8rem'}}>Saved privately on device</span></div>
      <textarea aria-label="Daily journal note" className="soft-button" style={{width:'100%',minHeight:130,borderRadius:18,resize:'vertical',textAlign:'left'}} placeholder="Anything you’d like to remember about today…" value={entry.note} onChange={(event)=>update({note:event.target.value})}/>
    </section>
    <section className="glass-card" style={{padding:22}}>
      <div style={{display:'flex',alignItems:'center',gap:8}}><Sparkles className="accent" size={19}/><h2 className="section-title" style={{margin:0}}>Mood-by-phase insights</h2></div>
      {insights.best?<p className="muted">Across your logged cycles, <strong>{insights.best.mood}</strong> appeared most often during the <strong>{phaseNames[insights.best.phase as keyof typeof phaseNames]}</strong> phase ({insights.best.count} log{insights.best.count===1?'':'s'}).</p>:<p className="muted">Log moods and symptoms across your cycle to see personal patterns here. Insights stay on your device.</p>}
      {insights.topSymptom&&<p className="muted">Most frequently noted symptom: <strong>{insights.topSymptom[0]}</strong> ({insights.topSymptom[1]} log{insights.topSymptom[1]===1?'':'s'}).</p>}
    </section>
  </div>;
}
