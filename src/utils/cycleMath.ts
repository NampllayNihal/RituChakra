import type { CyclePhase, PeriodLog } from '../types/rituchakra';

const DAY = 24 * 60 * 60 * 1000;

export function parseDate(date: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function dateKey(date: Date): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
}

export function addDays(date: string, days: number): string {
  const result = parseDate(date);
  result.setUTCDate(result.getUTCDate() + days);
  return dateKey(result);
}

export function daysBetween(from: string, to: string): number {
  return Math.round((parseDate(to).getTime() - parseDate(from).getTime()) / DAY);
}

export function getCycleDay(periods: PeriodLog[], cycleLength: number, today = dateKey(new Date())): number {
  const latest = [...periods].sort((a, b) => b.startDate.localeCompare(a.startDate))[0];
  if (!latest) return 1;
  const elapsed = daysBetween(latest.startDate, today);
  return ((elapsed % cycleLength) + cycleLength) % cycleLength + 1;
}

export function getPhase(day: number, periodLength: number, cycleLength: number): CyclePhase {
  if (day <= periodLength) return 'menstrual';
  if (day <= Math.floor(cycleLength * 0.45)) return 'follicular';
  if (day <= Math.floor(cycleLength * 0.58)) return 'ovulatory';
  return 'luteal';
}

export function getNextPeriodDate(periods: PeriodLog[], cycleLength: number, today = dateKey(new Date())): string {
  const latest = [...periods].sort((a, b) => b.startDate.localeCompare(a.startDate))[0];
  if (!latest) return addDays(today, cycleLength);
  const elapsed = daysBetween(latest.startDate, today);
  return addDays(today, (cycleLength - (elapsed % cycleLength)) % cycleLength);
}

export function cycleLengths(periods: PeriodLog[]): number[] {
  const sorted = [...periods].sort((a, b) => a.startDate.localeCompare(b.startDate));
  return sorted.slice(1).map((period, index) => daysBetween(sorted[index].startDate, period.startDate)).filter((length) => length > 0);
}

export function periodDuration(period: PeriodLog): number {
  return period.endDate ? daysBetween(period.startDate, period.endDate) + 1 : 1;
}
