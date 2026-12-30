import { getCycleDay, getPhase } from '../utils/cycleMath';
import { phaseMessages, phaseNames } from '../data/wellnessData';
import type { PeriodLog } from '../types/rituchakra';

export function CycleOrb3D({ periods, cycleLength, periodLength }: { periods: PeriodLog[]; cycleLength: number; periodLength: number }) {
  const day = getCycleDay(periods, cycleLength);
  const phase = getPhase(day, periodLength, cycleLength);
  return (
    <div className="glass-card" style={{ textAlign: 'center', padding: '25px 20px' }}>
      <div className="orb" aria-label={`Cycle day ${day}, ${phaseNames[phase]} phase`}>
        <div><span style={{ display: 'block', fontSize: '.85rem', letterSpacing: '.12em', textTransform: 'uppercase' }}>Cycle</span><strong>Day {day}</strong><div style={{ fontWeight: 700 }}>{phaseNames[phase]}</div></div>
      </div>
      <p className="muted" style={{ maxWidth: 360, margin: '0 auto' }}>{phaseMessages[phase]}</p>
    </div>
  );
}
