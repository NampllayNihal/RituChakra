import type { PeriodLog } from '../types/rituchakra';
import { addDays, daysBetween } from './cycleMath';
import { downloadBlob } from './storage';

function escapeIcs(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function createPeriodCalendarEvent(startDate: string, duration: number): string {
  const endDate = addDays(startDate, Math.max(1, duration));
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const uid = `rituchakra-${startDate}-${Date.now()}@local`;
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//RituChakra//Cycle Reminder//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    `UID:${uid}`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${startDate.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${endDate.replace(/-/g, '')}`,
    `SUMMARY:${escapeIcs('Expected period')}`, `DESCRIPTION:${escapeIcs('A gentle reminder from your private RituChakra cycle calendar.')}`,
    'BEGIN:VALARM', 'TRIGGER:-P2D', 'ACTION:DISPLAY', 'DESCRIPTION:Your period may start in two days.', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
}

export function exportPeriodCalendar(periods: PeriodLog[], expectedStart: string, duration: number): void {
  const matching = periods.find((period) => period.startDate === expectedStart);
  const eventDuration = matching?.endDate ? daysBetween(matching.startDate, matching.endDate) + 1 : duration;
  downloadBlob(createPeriodCalendarEvent(expectedStart, eventDuration), 'text/calendar;charset=utf-8', 'rituchakra-period-reminder.ics');
}
