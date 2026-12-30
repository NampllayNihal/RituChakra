import { useMemo } from 'react';
import { Printer, X } from 'lucide-react';
import type { DailyEntry, PeriodLog } from '../types/rituchakra';
import { cycleLengths, periodDuration } from '../utils/cycleMath';

export function DoctorReportModal({ periods, entries, onClose }: { periods: PeriodLog[]; entries: Record<string, DailyEntry>; onClose: () => void }) {
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - 3);
  const recentPeriods = periods.filter((period) => new Date(`${period.startDate}T00:00:00`) >= cutoff).sort((a,b) => a.startDate.localeCompare(b.startDate));
  const recentEntries = Object.values(entries).filter((entry) => new Date(`${entry.date}T00:00:00`) >= cutoff);
  const commonSymptoms = useMemo(() => {
    const counts: Record<string, number> = {};
    recentEntries.forEach((entry) => Object.keys(entry.symptoms).forEach((symptom) => { counts[symptom] = (counts[symptom] ?? 0) + 1; }));
    return Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0,5);
  }, [recentEntries]);
  const lengths = cycleLengths(recentPeriods);
  const average = lengths.length ? Math.round(lengths.reduce((a,b) => a+b,0)/lengths.length) : null;
  return <div className="modal-backdrop"><section className="glass-card modal" style={{ maxHeight:'90vh', overflow:'auto' }}>
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}><h2 style={{ margin:0 }}>Doctor-ready summary</h2><button className="soft-button no-print" onClick={onClose} aria-label="Close report"><X size={18}/></button></div>
    <p className="muted">Last three months · Stored only on this device</p>
    <div className="glass-card" style={{ padding:16, margin:'16px 0' }}><strong>Cycle dates</strong>{recentPeriods.length ? recentPeriods.map((period) => <p key={period.id} style={{ margin:'8px 0' }}>{period.startDate} – {period.endDate ?? 'ongoing'} · {periodDuration(period)} day(s)</p>) : <p className="muted">No period logs in this range.</p>}<p><strong>Average cycle length:</strong> {average ? `${average} days` : 'Not enough cycle history'}</p><strong>Frequently logged symptoms</strong><p>{commonSymptoms.length ? commonSymptoms.map(([name,count]) => `${name} (${count})`).join(' · ') : 'No symptoms logged in this range.'}</p></div>
    <button className="tactile no-print" style={{ padding:'11px 18px' }} onClick={() => window.print()}><Printer size={16}/> Print / Save as PDF</button>
  </section></div>;
}
