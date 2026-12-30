import { useEffect, useState } from 'react';
import { Check, Pause, Play } from 'lucide-react';
import { useAppData } from '../context/AppContext';
import { foodTips, menstrualFoodGroups, phaseNames, remedies, sleepPositions, yogaPoses } from '../data/wellnessData';
import { getCycleDay, getPhase } from '../utils/cycleMath';
import { PoseIllustration } from '../components/PoseIllustration';
import { BreathingCircle } from '../components/BreathingCircle';

type ReliefTab = 'Yoga'|'Sleep Positions'|'Food'|'Remedies';
const tabs: ReliefTab[] = ['Yoga','Sleep Positions','Food','Remedies'];
const initialTimers = { pose:0,heat:0 };

export function ReliefHubScreen({ initialTab }: { initialTab?: ReliefTab }) {
  const { periods,settings,checklist,setData }=useAppData();
  const [tab,setTab]=useState<ReliefTab>(initialTab??'Yoga');
  const [timers,setTimers]=useState(initialTimers);
  const [running,setRunning]=useState<'pose'|'heat'|null>(null);
  const phase=getPhase(getCycleDay(periods,settings.avgCycleLength),settings.avgPeriodLength,settings.avgCycleLength);
  useEffect(()=>{
    if(!running)return;
    const timer=window.setInterval(()=>setTimers((state)=>{
      const next=Math.max(0,state[running]-1);
      if(next===0)setRunning(null);
      return {...state,[running]:next};
    }),1000);
    return()=>window.clearInterval(timer);
  },[running]);
  const startTimer=(kind:'pose'|'heat',seconds:number)=>{setTimers((state)=>({...state,[kind]:seconds}));setRunning(kind);};
  const timerText=(value:number)=>`${Math.floor(value/60).toString().padStart(2,'0')}:${(value%60).toString().padStart(2,'0')}`;
  const toggleChecklist=(id:string)=>setData((state)=>({...state,checklist:state.checklist.map((item)=>item.id===id?{...item,checked:!item.checked}:item)}));
  return <div className="page-grid">
    <header><p className="muted" style={{margin:'0 0 4px'}}>Gentle support for how you feel</p><h1 style={{margin:0}}>Relief & care</h1></header>
    <div className="glass-card" style={{display:'flex',gap:6,padding:7,overflowX:'auto'}}>{tabs.map((name)=><button key={name} onClick={()=>setTab(name)} className={`soft-button${tab===name?' tab-active':''}`} style={{whiteSpace:'nowrap',flex:1}}>{name}</button>)}</div>
    {tab==='Yoga'&&<div className="page-grid two">{yogaPoses.map((pose)=><article className="glass-card" key={pose.id} style={{padding:18}}><PoseIllustration id={pose.id}/><span className="pill">{pose.sanskrit}</span><h2 style={{marginBottom:5}}>{pose.name}</h2><p className="muted">{pose.benefit}</p><ol className="muted" style={{paddingLeft:20}}>{pose.steps.map((step)=><li key={step} style={{marginBottom:5}}>{step}</li>)}</ol><button className="tactile" style={{padding:'9px 14px'}} onClick={()=>running==='pose'?setRunning(null):startTimer('pose',pose.duration)}>{running==='pose'?<><Pause size={15}/> Pause</>:<><Play size={15}/> Start {pose.duration}s pose timer</>}</button>{timers.pose>0&&<strong className="accent" style={{marginLeft:12}}>{timerText(timers.pose)}</strong>}</article>)}</div>}
    {tab==='Sleep Positions'&&<div className="page-grid two">{sleepPositions.map((position)=><article className="glass-card wellness-card" key={position.id} style={{padding:18}}><PoseIllustration id={position.id} type="sleep"/><h2 style={{marginBottom:5}}>{position.name}</h2><p className="muted">{position.benefit}</p><p><strong>Pillow tip:</strong> <span className="muted">{position.pillow}</span></p><span className="pill">Best for: {position.bestFor}</span></article>)}</div>}
    {tab==='Food'&&<div className="page-grid">
      <section className="glass-card" style={{padding:20}}><h2 style={{margin:'0 0 4px'}}>Food for your {phaseNames[phase]} phase</h2><p className="muted" style={{margin:0}}>Choose another phase below to preview its guide.</p></section>
      <FoodGuides activePhase={phase}/>
    </div>}
    {tab==='Remedies'&&<div className="page-grid two">
      <section className="page-grid">{remedies.map((remedy,index)=><article className="glass-card" key={remedy.title} style={{padding:19}}><h2 style={{margin:'0 0 8px'}}>{remedy.title}</h2><p className="muted">{remedy.description}</p>{index===0&&<button className="tactile" style={{padding:'9px 14px'}} onClick={()=>running==='heat'?setRunning(null):startTimer('heat',900)}>{running==='heat'?<><Pause size={15}/> Pause</>:<><Play size={15}/> Start 15-min heat timer</>}</button>}{index===0&&timers.heat>0&&<strong className="accent" style={{marginLeft:12}}>{timerText(timers.heat)}</strong>}</article>)}
      <p className="muted" style={{fontSize:'.85rem'}}>If pain regularly disrupts daily life, consider speaking with a healthcare professional.</p>
      </section>
      <div className="page-grid"><BreathingCircle/><section className="glass-card" style={{padding:20}}><h2 className="section-title">PMS comfort kit</h2><div className="page-grid">{checklist.map((item)=><label key={item.id} className="soft-button" style={{display:'flex',alignItems:'center',gap:10,textAlign:'left',borderRadius:15}}><input type="checkbox" checked={item.checked} onChange={()=>toggleChecklist(item.id)}/><span style={{flex:1,textDecoration:item.checked?'line-through':'none'}}>{item.label}</span>{item.checked&&<Check size={16} className="accent"/>}</label>)}</div></section></div>
    </div>}
  </div>;
}

function FoodGuides({activePhase}:{activePhase:keyof typeof foodTips}){
  const [preview,setPreview]=useState<keyof typeof foodTips>(activePhase);
  useEffect(()=>setPreview(activePhase),[activePhase]);
  const tips=foodTips[preview];
  return <div className="page-grid">
    <div style={{display:'flex',gap:7,flexWrap:'wrap'}}>{(Object.keys(phaseNames) as Array<keyof typeof phaseNames>).map((phase)=><button key={phase} className={`soft-button${phase===preview?' tab-active':''}`} onClick={()=>setPreview(phase)}>{phaseNames[phase]}</button>)}</div>
    {preview==='menstrual'?<>
      <section className="food-phase-intro glass-card"><span className="pill">Gentle nourishment</span><h2>Menstrual phase support</h2><p className="muted">Choose foods and drinks that feel good for you. This guide offers ideas, not medical advice.</p></section>
      <div className="page-grid two">{menstrualFoodGroups.map((group)=><article className="glass-card food-guide-card" key={group.id}>
        <img className="food-guide-image" src={group.image} alt="" loading="lazy" decoding="async"/>
        <div className="food-guide-content"><span className={`pill${group.id==='limit'?' food-limit-pill':''}`}>{group.id==='limit'?'Limit or avoid':'Eat more'}</span><h2>{group.title}</h2><p className="muted">{group.description}</p>
          <ul className="food-guide-list">{group.items.map((item)=><li key={item.name}><strong>{item.name}</strong>{item.detail&&<span> — {item.detail}</span>}</li>)}</ul>
          {group.tip&&<p className="food-pairing"><strong>Pairing tip:</strong> {group.tip}</p>}
        </div>
      </article>)}</div>
    </>:<div className="page-grid three">{[['Eat more',tips.eat],['Warm drinks',tips.drinks],['Limit / avoid',tips.limit]].map(([heading,list])=><section className="glass-card" style={{padding:18}} key={heading as string}><h2 style={{marginTop:0}}>{heading as string}</h2><ul className="muted" style={{paddingLeft:20}}>{(list as string[]).map((item)=><li key={item} style={{marginBottom:8}}>{item}</li>)}</ul>{heading==='Eat more'&&<small className="muted">Pair iron-rich foods with a source of vitamin C when helpful.</small>}</section>)}</div>}
  </div>;
}
