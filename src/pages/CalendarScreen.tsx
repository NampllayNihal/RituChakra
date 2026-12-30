import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useAppData } from '../context/AppContext';
import { cycleLengths, dateKey, daysBetween, getNextPeriodDate, parseDate, periodDuration } from '../utils/cycleMath';
import type { FlowIntensity, PeriodLog } from '../types/rituchakra';
import type { ScreenName } from '../components/BottomNav';

export function CalendarScreen({ onNavigate }: { onNavigate: (screen: ScreenName, date?: string) => void }) {
  const { periods, entries, settings, setData } = useAppData();
  const [month, setMonth] = useState(() => { const date = new Date(); return new Date(date.getFullYear(),date.getMonth(),1); });
  const [selected, setSelected] = useState<string | null>(null);
  const [flow, setFlow] = useState<FlowIntensity>('medium');
  const firstDay = new Date(month.getFullYear(),month.getMonth(),1).getDay();
  const days = new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  const today = dateKey(new Date());
  const nextPeriod = getNextPeriodDate(periods,settings.avgCycleLength);
  const lengths = cycleLengths(periods);
  const stats = lengths.length ? { min:Math.min(...lengths), max:Math.max(...lengths), avg:Math.round(lengths.reduce((sum,n)=>sum+n,0)/lengths.length) } : null;
  const chartData = useMemo(() => lengths.slice(-6).map((length,index) => ({ cycle:`Cycle ${index+1}`, days:length })),[lengths]);
  const hasPeriod = (day: string) => periods.some((period) => day >= period.startDate && day <= (period.endDate ?? period.startDate));
  const periodForDay = (day: string) => periods.find((period) => day >= period.startDate && day <= (period.endDate ?? period.startDate));
  const logPeriodStart = (day: string) => {
    const already = periods.some((period) => period.startDate === day);
    if (already) return;
    const newPeriod: PeriodLog = { id: crypto.randomUUID(), startDate:day, flowByDate:{ [day]:flow } };
    setData((state) => ({ ...state, periods:[...state.periods,newPeriod].sort((a,b)=>a.startDate.localeCompare(b.startDate)) }));
  };
  const togglePeriodEnd = (day: string) => {
    const target = periodForDay(day) ?? [...periods].sort((a,b)=>b.startDate.localeCompare(a.startDate)).find((period) => period.startDate <= day && !period.endDate);
    if (!target) { logPeriodStart(day); return; }
    setData((state) => ({ ...state, periods:state.periods.map((period) => period.id === target.id ? { ...period,endDate:day,flowByDate:{...period.flowByDate,[day]:flow} } : period) }));
  };
  const saveFlow = (day: string) => {
    const target = periodForDay(day);
    if (target) setData((state) => ({ ...state,periods:state.periods.map((period)=>period.id===target.id?{...period,flowByDate:{...period.flowByDate,[day]:flow}}:period) }));
  };
  return <div className="page-grid">
    <header><p className="muted" style={{ margin:'0 0 4px' }}>Cycle insights</p><h1 style={{ margin:0 }}>Calendar & history</h1></header>
    <section className="glass-card" style={{ padding:20 }}>
      <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:15 }}><button className="soft-button" aria-label="Previous month" onClick={()=>setMonth(new Date(month.getFullYear(),month.getMonth()-1,1))}><ChevronLeft size={18}/></button><h2 style={{ margin:0 }}>{month.toLocaleDateString(undefined,{month:'long',year:'numeric'})}</h2><button className="soft-button" aria-label="Next month" onClick={()=>setMonth(new Date(month.getFullYear(),month.getMonth()+1,1))}><ChevronRight size={18}/></button></div>
      <div className="calendar-grid" style={{ marginBottom:6 }}>{['S','M','T','W','T','F','S'].map((day,index)=><div key={`${day}-${index}`} style={{ textAlign:'center',color:'var(--muted)',fontSize:'.8rem',padding:5 }}>{day}</div>)}</div>
      <div className="calendar-grid">{Array.from({length:firstDay},(_,index)=><div key={`blank-${index}`}/>)}{Array.from({length:days},(_,index)=>{
        const dayNumber=index+1; const date=`${month.getFullYear()}-${String(month.getMonth()+1).padStart(2,'0')}-${String(dayNumber).padStart(2,'0')}`;
        const logged=hasPeriod(date); const predicted=daysBetween(nextPeriod,date)>=0&&daysBetween(nextPeriod,date)<settings.avgPeriodLength; const daysBeforeNext=daysBetween(date,nextPeriod); const fertile=daysBeforeNext>=14&&daysBeforeNext<=19; const entry=entries[date]; const hasEntry=Boolean(entry&&(entry.note||entry.moods.length||Object.keys(entry.symptoms).length||entry.waterGlasses||entry.sleepHours||entry.medsTaken.length));
        return <button key={date} className={`calendar-cell${logged?' period':''}${fertile?' fertile':''}${date===today?' today':''}${date===selected?' selected':''}`} onClick={()=>setSelected(date)} aria-label={`${date}${logged?', logged period':''}${hasEntry?', has daily log':''}${predicted?', predicted period':''}${fertile?', estimated fertile window':''}`} title={hasEntry?'Open saved daily log':predicted&&!logged?'Predicted period':fertile?'Estimated fertile window':''}>{dayNumber}{(hasEntry||predicted||fertile)&&<i className="dot" style={{ background:hasEntry?'var(--accent)':predicted?'#d96b8a':'#8b6fc9' }}/>}</button>;
      })}</div>
      <div style={{ display:'flex',gap:14,flexWrap:'wrap',marginTop:16,fontSize:'.82rem' }}><span><i className="dot" style={{ display:'inline-block',position:'static',transform:'none',marginRight:5 }}/> Logged period</span><span style={{color:'var(--accent-soft)'}}>● Predicted period</span><span style={{color:'#8b6fc9'}}>● Estimated fertile window</span><span className="muted">● Mood or note</span></div>
    </section>
    <section>
      <h2 className="section-title">Cycle history</h2>
      <div className="page-grid three">
        {[['Shortest cycle',stats?`${stats.min} days`:'—'],['Average cycle',stats?`${stats.avg} days`:'—'],['Longest cycle',stats?`${stats.max} days`:'—']].map(([label,value])=><div key={label} className="glass-card" style={{ padding:17 }}><span className="muted">{label}</span><div style={{ fontSize:'1.5rem',fontWeight:800,marginTop:5 }}>{value}</div></div>)}
      </div>
    </section>
    {chartData.length>0&&<section className="glass-card" style={{ padding:20,height:280 }}><h3 style={{ marginTop:0 }}>Cycle length trend</h3><ResponsiveContainer width="100%" height="85%"><BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="cycle"/><YAxis domain={[0,'dataMax + 5']} width={32}/><Tooltip/><Bar dataKey="days" fill="var(--accent)" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></section>}
    <section className="glass-card" style={{ padding:20 }}><h2 className="section-title">Logged periods</h2>{periods.length? [...periods].sort((a,b)=>b.startDate.localeCompare(a.startDate)).map((period)=><p key={period.id} style={{ borderBottom:'1px solid var(--line)',paddingBottom:8 }}>{period.startDate} – {period.endDate??'ongoing'} · {periodDuration(period)} day(s)</p>):<p className="muted">Your period logs will appear here as you add them.</p>}</section>
    {selected&&<div className="day-sheet" onClick={()=>setSelected(null)}><section onClick={(event)=>event.stopPropagation()}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><h2 style={{margin:0}}>{parseDate(selected).toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'})}</h2><button className="soft-button" onClick={()=>setSelected(null)} aria-label="Close day details"><X size={18}/></button></div>
      <p className="muted">{periodForDay(selected)?'Period day logged. Choose a flow level and save it.':'Log a period start or update period details for this day.'}</p>
      <div className="day-summary">
        <h3 style={{margin:'0 0 8px'}}>Your log for this day</h3>
        {periodForDay(selected)?.flowByDate[selected]&&<p><strong>Flow:</strong> <span className="pill">{periodForDay(selected)?.flowByDate[selected]}</span></p>}
        {entries[selected] ? <>
          {entries[selected].moods.length>0&&<p><strong>Mood:</strong> {entries[selected].moods.join(', ')}</p>}
          {Object.keys(entries[selected].symptoms).length>0&&<p><strong>Symptoms:</strong> {Object.entries(entries[selected].symptoms).map(([name,severity])=>`${name} (${severity}/5)`).join(', ')}</p>}
          {entries[selected].note&&<p><strong>Note:</strong> {entries[selected].note}</p>}
          {(entries[selected].waterGlasses>0||entries[selected].sleepHours>0||entries[selected].medsTaken.length>0)&&<p><strong>Daily care:</strong> {entries[selected].waterGlasses} glasses of water · {entries[selected].sleepHours} hrs sleep{entries[selected].medsTaken.length?` · ${entries[selected].medsTaken.join(', ')}`:''}</p>}
          {!entries[selected].moods.length&&!Object.keys(entries[selected].symptoms).length&&!entries[selected].note&&entries[selected].waterGlasses===0&&entries[selected].sleepHours===0&&entries[selected].medsTaken.length===0&&<p className="muted">No mood or journal details saved for this day yet.</p>}
        </>:<p className="muted">There’s no daily log saved for this date yet.</p>}
      </div>
      <label>Flow intensity<select className="soft-button" style={{marginLeft:10}} value={flow} onChange={(event)=>setFlow(event.target.value as FlowIntensity)}><option value="light">Light</option><option value="medium">Medium</option><option value="heavy">Heavy</option></select></label>
      <div style={{display:'flex',gap:9,flexWrap:'wrap',marginTop:18}}><button className="tactile" style={{padding:'10px 15px'}} onClick={()=>{logPeriodStart(selected);saveFlow(selected);setSelected(null);}}>Start period here</button><button className="soft-button" onClick={()=>{togglePeriodEnd(selected);setSelected(null);}}>End / mark period day</button><button className="soft-button" onClick={()=>{saveFlow(selected);setSelected(null);}}>Save flow</button><button className="soft-button" onClick={()=>onNavigate('log',selected)}>Open this day’s log</button></div>
    </section></div>}
  </div>;
}
