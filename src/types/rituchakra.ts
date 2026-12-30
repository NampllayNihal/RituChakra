export type FlowIntensity = 'light' | 'medium' | 'heavy';
export type CyclePhase = 'menstrual' | 'follicular' | 'ovulatory' | 'luteal';
export type ThemeName = 'rose' | 'lavender' | 'sage' | 'dark';

export interface PeriodLog {
  id: string;
  startDate: string;
  endDate?: string;
  flowByDate: Record<string, FlowIntensity>;
}

export interface DailyEntry {
  date: string;
  moods: string[];
  symptoms: Record<string, number>;
  note: string;
  waterGlasses: number;
  sleepHours: number;
  medsTaken: string[];
}

export interface UserSettings {
  avgCycleLength: number;
  avgPeriodLength: number;
  theme: ThemeName;
  pinEnabled: boolean;
  pinHash?: string;
  customMeds: string[];
  installBannerDismissedAt?: number;
  notificationsEnabled: boolean;
}

export interface ComfortChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface WellnessState {
  periods: PeriodLog[];
  entries: Record<string, DailyEntry>;
  settings: UserSettings;
  checklist: ComfortChecklistItem[];
}

export const DEFAULT_SETTINGS: UserSettings = {
  avgCycleLength: 28,
  avgPeriodLength: 5,
  theme: 'rose',
  pinEnabled: false,
  customMeds: ['Iron', 'Magnesium', 'Painkiller', 'Multivitamin'],
  notificationsEnabled: false,
};
