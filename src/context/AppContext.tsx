import { createContext, useContext, useEffect, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import type { WellnessState } from '../types/rituchakra';
import { readWellnessState, writeWellnessState } from '../utils/storage';

type AppContextValue = WellnessState & { setData: Dispatch<SetStateAction<WellnessState>> };
const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<WellnessState>(readWellnessState);
  useEffect(() => writeWellnessState(data), [data]);
  const value = useMemo(() => ({ ...data, setData }), [data]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppData(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) throw new Error('useAppData must be used inside AppProvider.');
  return value;
}
