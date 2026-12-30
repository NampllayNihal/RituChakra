import { DEFAULT_SETTINGS, type ComfortChecklistItem, type DailyEntry, type PeriodLog, type WellnessState } from '../types/rituchakra';

const STORAGE_KEY = 'rituchakra-data-v1';
export const DEFAULT_CHECKLIST: ComfortChecklistItem[] = [
  { id: 'heating-pad', label: 'Heating pad', checked: false },
  { id: 'warm-water', label: 'Warm water bottle', checked: false },
  { id: 'herbal-tea', label: 'Herbal tea', checked: false },
  { id: 'playlist', label: 'Cozy playlist', checked: false },
  { id: 'rest', label: 'Rest break', checked: false },
  { id: 'clothes', label: 'Loose comfortable clothes', checked: false },
];

export function readWellnessState(): WellnessState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { periods: [], entries: {}, settings: DEFAULT_SETTINGS, checklist: DEFAULT_CHECKLIST };
    const parsed = JSON.parse(raw) as Partial<WellnessState>;
    return {
      periods: Array.isArray(parsed.periods) ? parsed.periods as PeriodLog[] : [],
      entries: parsed.entries && typeof parsed.entries === 'object' ? parsed.entries as Record<string, DailyEntry> : {},
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist as ComfortChecklistItem[] : DEFAULT_CHECKLIST,
    };
  } catch (error) {
    console.error('Unable to read RituChakra data from this device.', error);
    return { periods: [], entries: {}, settings: DEFAULT_SETTINGS, checklist: DEFAULT_CHECKLIST };
  }
}

export function writeWellnessState(state: WellnessState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Unable to save RituChakra data on this device.', error);
    throw error;
  }
}

export function exportBackup(state: WellnessState): void {
  downloadBlob(JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), ...state }, null, 2), 'application/json', 'rituchakra-backup.json');
}

export function downloadBlob(content: string, type: string, filename: string): void {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function validateBackup(input: unknown): WellnessState {
  if (!input || typeof input !== 'object') throw new Error('The selected file is not a valid RituChakra backup.');
  const candidate = input as Partial<WellnessState>;
  if (!Array.isArray(candidate.periods) || !candidate.entries || typeof candidate.entries !== 'object' || !candidate.settings || typeof candidate.settings !== 'object') {
    throw new Error('The selected file is missing required RituChakra backup data.');
  }
  return {
    periods: candidate.periods as PeriodLog[],
    entries: candidate.entries as Record<string, DailyEntry>,
    settings: { ...DEFAULT_SETTINGS, ...candidate.settings },
    checklist: Array.isArray(candidate.checklist) ? candidate.checklist : DEFAULT_CHECKLIST,
  };
}

export const clearStoredData = (): void => localStorage.removeItem(STORAGE_KEY);
