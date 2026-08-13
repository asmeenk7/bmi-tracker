import { useCallback, useEffect, useState } from 'react';

const SCHEMA_VERSION = 1;

function storageKeyFor(profileId) {
  return `bmi-tracker:goal:${profileId}`;
}

function readGoal(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== SCHEMA_VERSION || !(parsed.targetWeightKg > 0)) return null;
    return { targetWeightKg: parsed.targetWeightKg };
  } catch {
    return null;
  }
}

function writeGoal(key, goal) {
  try {
    if (!goal) {
      window.localStorage.removeItem(key);
      return;
    }
    window.localStorage.setItem(
      key,
      JSON.stringify({ version: SCHEMA_VERSION, targetWeightKg: goal.targetWeightKg })
    );
  } catch {
    // localStorage unavailable (private mode, quota exceeded) — fail silently
  }
}

// Callers remount this hook (via a `key`) when profileId changes, so the
// storage key is stable for the hook's lifetime — no need to react to it changing.
export function useGoal(profileId) {
  const storageKey = storageKeyFor(profileId);
  const [goal, setGoalState] = useState(() => readGoal(storageKey));

  useEffect(() => {
    writeGoal(storageKey, goal);
  }, [storageKey, goal]);

  const setGoal = useCallback((targetWeightKg) => {
    setGoalState(targetWeightKg > 0 ? { targetWeightKg } : null);
  }, []);

  const clearGoal = useCallback(() => setGoalState(null), []);

  return { goal, setGoal, clearGoal };
}
