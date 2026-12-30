import { useEffect, useState } from 'react';
import { AppProvider, useAppData } from './context/AppContext';
import { BottomNav, type ScreenName } from './components/BottomNav';
import { InstallPromptBar } from './components/InstallPromptBar';
import { PinLockScreen, hashPin } from './components/PinLockScreen';
import { HomeDashboard } from './pages/HomeDashboard';
import { CalendarScreen } from './pages/CalendarScreen';
import { LogMoodScreen } from './pages/LogMoodScreen';
import { ReliefHubScreen } from './pages/ReliefHubScreen';
import { SettingsScreen } from './pages/SettingsScreen';
import { dateKey } from './utils/cycleMath';
import './index.css';

function AppContent() {
  const {settings}=useAppData();
  const [screen,setScreen]=useState<ScreenName>('home');
  const [locked,setLocked]=useState(()=>settings.pinEnabled);
  const [showBreathing,setShowBreathing]=useState(false);
  const [logDate,setLogDate]=useState(dateKey(new Date()));
  const navigateTo=(next:ScreenName,date?:string)=>{
    setScreen(next);
    if(next==='log')setLogDate(date??dateKey(new Date()));
    if(next!=='relief')setShowBreathing(false);
  };
  useEffect(()=>{
    document.documentElement.dataset.theme=settings.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',settings.theme==='dark'?'#1b1521':settings.theme==='lavender'?'#f7f4ff':settings.theme==='sage'?'#f3f8f5':'#fff5f7');
  },[settings.theme]);
  const unlock=async(pin:string)=>await hashPin(pin)===settings.pinHash;
  if(locked&&settings.pinEnabled)return <PinLockScreen onUnlock={async(pin)=>{const valid=await unlock(pin);if(valid)setLocked(false);return valid;}}/>;
  return <div className="app-shell">
    <InstallPromptBar onHome={screen==='home'}/>
    {screen==='home'&&<HomeDashboard onNavigate={navigateTo} onBreathe={()=>{setScreen('relief');setShowBreathing(true);}}/>}
    {screen==='calendar'&&<CalendarScreen onNavigate={navigateTo}/>}
    {screen==='log'&&<LogMoodScreen initialDate={logDate}/>}
    {screen==='relief'&&<ReliefHubScreen initialTab={showBreathing?'Remedies':undefined}/>}
    {screen==='settings'&&<SettingsScreen/>}
    <BottomNav active={screen} onChange={navigateTo}/>
  </div>;
}

export default function App() {
  return <AppProvider><AppContent/></AppProvider>;
}
