import { createContext, useContext } from 'react';
import { useBmiHistory } from '../hooks/useBmiHistory.js';

const BmiHistoryContext = createContext(null);

export function BmiHistoryProvider({ profileId, children }) {
  const value = useBmiHistory(profileId);
  return <BmiHistoryContext.Provider value={value}>{children}</BmiHistoryContext.Provider>;
}

export function useBmiHistoryContext() {
  const ctx = useContext(BmiHistoryContext);
  if (!ctx) {
    throw new Error('useBmiHistoryContext must be used within a BmiHistoryProvider');
  }
  return ctx;
}
