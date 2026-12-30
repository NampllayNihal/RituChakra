import { useRef, useState } from 'react';
import { Download, FileUp, LockKeyhole, Plus, Printer, ShieldCheck, Trash2, X } from 'lucide-react';
import { useAppData } from '../context/AppContext';
import { DoctorReportModal } from '../components/DoctorReportModal';
import { hashPin } from '../components/PinLockScreen';
import { exportPeriodCalendar } from '../utils/calendarExport';
import { getNextPeriodDate } from '../utils/cycleMath';
import { clearStoredData, exportBackup, validateBackup } from '../utils/storage';
import type { ThemeName } from '../types/rituchakra';

const themes: {id:ThemeName;name:string;swatch:string}[]=[
  {id:'rose',name:'Rose Bloom',swatch:'#d96b8a'},
  {id:'lavender',name:'Lavender Calm',swatch:'#8b6fc9'},
  {id:'sage',name:'Sage Serenity',swatch:'#5b9279'},
  {id:'dark',name:'Velvet Night',swatch:'#e89cb4'},
];

export function SettingsScreen() {
  const {periods,entries,settings,checklist,setData}=useAppData();
  const [report,setReport]=useState(false);
  const [confirmClear,setConfirmClear]=useState(false);
  const [feedback,setFeedback]=useState('');
  const [medDraft,setMedDraft]=useState('');
  const fileInput=useRef<HTMLInputElement>(null);
  const nextDate=getNextPeriodDate(periods,settings.avgCycleLength);
  const setSetting=(patch:Partial<typeof settings>)=>setData((state)=>({...state,settings:{...state.settings,...patch}}));
  const setPin=async()=>{
    const pin=window.prompt('Choose a new 4-digit PIN:');
    if(!pin)return;
    if(!/^\d{4}$/.test(pin)){setFeedback('PIN must contain exactly four digits.');return;}
    const confirm=window.prompt('Enter the same 4-digit PIN again:');
    if(pin!==confirm){setFeedback('PINs did not match. No changes were made.');return;}
    setSetting({pinEnabled:true,pinHash:await hashPin(pin)});
    setFeedback(settings.pinEnabled?'PIN updated.':'App lock is ready. It will appear the next time you open RituChakra.');
  };
  const removePin=()=>{
    if(window.confirm('Turn off your app lock?')){setSetting({pinEnabled:false,pinHash:undefined});setFeedback('App lock turned off.');}
  };
  const addMedication=()=>{
    const name=medDraft.trim();
    if(!name)return;
    if(settings.customMeds.some((med)=>med.toLocaleLowerCase()===name.toLocaleLowerCase())){setFeedback('That medication is already on your list.');return;}
    setSetting({customMeds:[...settings.customMeds,name]});
    setMedDraft('');
  };
  const toggleNotifications=async()=>{
    if(settings.notificationsEnabled){setSetting({notificationsEnabled:false});setFeedback('Browser notifications turned off.');return;}
    if(!('Notification' in window)){setFeedback('Browser notifications are not supported here.');return;}
    const permission=Notification.permission==='granted'?'granted':await Notification.requestPermission();
    if(permission!=='granted'){setFeedback('Notification permission was not granted.');return;}
    setSetting({notificationsEnabled:true});
    new Notification('RituChakra reminders enabled',{body:'Your reminder preference is saved on this device.'});
    setFeedback('Notifications enabled on this device.');
  };
  const importFile=async(file:File|undefined)=>{
    if(!file)return;
    try {
      const restored=validateBackup(JSON.parse(await file.text()));
      setData(restored);
      setFeedback('Backup restored successfully.');
    } catch(error) {
      setFeedback(error instanceof Error?error.message:'Unable to restore the selected backup.');
    } finally { if(fileInput.current)fileInput.current.value=''; }
  };
  const clearAll=()=>{
    clearStoredData();
    setData({periods:[],entries:{},settings:{avgCycleLength:28,avgPeriodLength:5,theme:'rose',pinEnabled:false,customMeds:['Iron','Magnesium','Painkiller','Multivitamin'],notificationsEnabled:false},checklist:[{id:'heating-pad',label:'Heating pad',checked:false},{id:'warm-water',label:'Warm water bottle',checked:false},{id:'herbal-tea',label:'Herbal tea',checked:false},{id:'playlist',label:'Cozy playlist',checked:false},{id:'rest',label:'Rest break',checked:false},{id:'clothes',label:'Loose comfortable clothes',checked:false}]});
    setConfirmClear(false);setFeedback('Your local RituChakra data was cleared.');
  };
  return <div className="page-grid">
    <header><p className="muted" style={{margin:'0 0 4px'}}>Your app, your choices</p><h1 style={{margin:0}}>Settings & privacy</h1></header>
    <section className="glass-card" style={{padding:22}}>
      <h2 className="section-title">Cycle settings</h2><p className="muted">Estimates are for personal tracking and may vary.</p>
      <div className="page-grid two">
        <label>Average cycle length <strong>{settings.avgCycleLength} days</strong><input className="range" type="range" min="21" max="40" value={settings.avgCycleLength} onChange={(event)=>setSetting({avgCycleLength:Number(event.target.value)})}/><small className="muted">21–40 days</small></label>
        <label>Average period duration <strong>{settings.avgPeriodLength} days</strong><input className="range" type="range" min="2" max="10" value={settings.avgPeriodLength} onChange={(event)=>setSetting({avgPeriodLength:Number(event.target.value)})}/><small className="muted">2–10 days</small></label>
      </div>
    </section>
    <section className="glass-card" style={{padding:22}}>
      <h2 className="section-title">Reminders</h2><p className="muted">Calendar reminders can notify you even when this app is closed, depending on your calendar app.</p>
      <div style={{display:'flex',gap:10,flexWrap:'wrap',alignItems:'center'}}><button className="tactile" style={{padding:'10px 15px'}} onClick={()=>exportPeriodCalendar(periods,nextDate,settings.avgPeriodLength)}><Download size={16}/> Download .ics reminder</button><button className="soft-button" aria-pressed={settings.notificationsEnabled} onClick={()=>void toggleNotifications()}><ShieldCheck size={16}/> Browser notifications: {settings.notificationsEnabled?'On':'Off'}</button></div>
    </section>
    <section className="glass-card" style={{padding:22}}>
      <h2 className="section-title">Choose your theme</h2><div className="page-grid two">{themes.map((theme)=><button key={theme.id} className="soft-button" aria-pressed={settings.theme===theme.id} onClick={()=>setSetting({theme:theme.id})} style={{display:'flex',alignItems:'center',gap:12,textAlign:'left',borderRadius:18,padding:14,boxShadow:settings.theme===theme.id?'inset 0 0 0 2px var(--accent)':'none'}}><span style={{width:28,height:28,borderRadius:50,background:theme.swatch,boxShadow:'inset 0 2px 6px #ffffff77'}}/><span><strong>{theme.name}</strong>{settings.theme===theme.id&&<small style={{display:'block',color:'var(--muted)'}}>Current theme</small>}</span></button>)}</div>
    </section>
    <section className="glass-card" style={{padding:22}}>
      <h2 className="section-title">Medication & supplement list</h2><p className="muted">Personalize the check-off options shown on your home screen.</p>
      <form onSubmit={(event)=>{event.preventDefault();addMedication();}} style={{display:'flex',gap:8,marginBottom:12}}><input className="soft-button" aria-label="New medication name" placeholder="Add a medication" value={medDraft} onChange={(event)=>setMedDraft(event.target.value)}/><button type="submit" className="tactile" style={{padding:'9px 14px'}}><Plus size={16}/> Add</button></form>
      <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{settings.customMeds.map((med)=><span key={med} className="soft-button" style={{display:'flex',gap:6,alignItems:'center'}}>{med}<button aria-label={`Remove ${med}`} onClick={()=>setSetting({customMeds:settings.customMeds.filter((item)=>item!==med)})}><X size={14}/></button></span>)}</div>
    </section>
    <section className="glass-card" style={{padding:22}}>
      <h2 className="section-title">Privacy & device data</h2><p className="muted">Your logs and settings stay in this browser’s local storage. Export a backup before clearing site data.</p>
      <div style={{display:'flex',gap:9,flexWrap:'wrap'}}>{settings.pinEnabled?<><button className="soft-button" onClick={()=>void setPin()}><LockKeyhole size={16}/> Change PIN</button><button className="soft-button" onClick={removePin}>Turn app lock off</button></>:<button className="soft-button" onClick={()=>void setPin()}><LockKeyhole size={16}/> Set 4-digit app PIN</button>}<button className="soft-button" onClick={()=>exportBackup({periods,entries,settings,checklist})}><Download size={16}/> Export JSON backup</button><button className="soft-button" onClick={()=>fileInput.current?.click()}><FileUp size={16}/> Restore backup</button><input ref={fileInput} type="file" accept="application/json,.json" hidden onChange={(event)=>void importFile(event.target.files?.[0])}/><button className="soft-button" style={{color:'#b34760'}} onClick={()=>setConfirmClear(true)}><Trash2 size={16}/> Clear all data</button></div>
      {feedback&&<p className="muted" role="status">{feedback}</p>}
    </section>
    <section className="glass-card" style={{padding:22}}><h2 className="section-title">Doctor-ready report</h2><p className="muted">Prepare a printable summary of your recent cycle dates, cycle length, and symptoms.</p><button className="soft-button" onClick={()=>setReport(true)}><Printer size={16}/> Preview 3-month summary</button></section>
    {confirmClear&&<div className="modal-backdrop"><section className="glass-card modal" role="dialog" aria-modal="true" aria-labelledby="clear-title"><h2 id="clear-title">Clear all local data?</h2><p className="muted">This permanently removes cycle logs, notes, settings, and checklist state from this browser.</p><div style={{display:'flex',justifyContent:'flex-end',gap:8}}><button className="soft-button" onClick={()=>setConfirmClear(false)}>Cancel</button><button className="tactile" style={{padding:'10px 15px'}} onClick={clearAll}>Clear data</button></div></section></div>}
    {report&&<DoctorReportModal periods={periods} entries={entries} onClose={()=>setReport(false)}/>}
  </div>;
}
