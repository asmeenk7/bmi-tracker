import { createContext, useContext } from 'react';
import { useGoal } from '../hooks/useGoal.js';

const GoalContext = createContext(null);

export function GoalProvider({ profileId, children }) {
  const value = useGoal(profileId);
  return <GoalContext.Provider value={value}>{children}</GoalContext.Provider>;
}

export function useGoalContext() {
  const ctx = useContext(GoalContext);
  if (!ctx) {
    throw new Error('useGoalContext must be used within a GoalProvider');
  }
  return ctx;
}
