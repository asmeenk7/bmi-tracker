import { useCallback, useEffect, useMemo, useState } from 'react';

const SCHEMA_VERSION = 1;

function storageKeyFor(profileId) {
  return `bmi-tracker:history:${profileId}`;
}

function readFromStorage(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== SCHEMA_VERSION || !Array.isArray(parsed.entries)) {
      return [];
    }
    return parsed.entries;
  } catch {
    return [];
  }
}

function writeToStorage(key, entries) {
  try {
    window.localStorage.setItem(key, JSON.stringify({ version: SCHEMA_VERSION, entries }));
  } catch {
    // localStorage unavailable (private mode, quota exceeded) — fail silently
  }
}

// Callers remount this hook (via a `key`) when profileId changes, so the
// storage key is stable for the hook's lifetime — no need to react to it changing.
export function useBmiHistory(profileId) {
  const storageKey = storageKeyFor(profileId);
  const [history, setHistory] = useState(() => readFromStorage(storageKey));

  useEffect(() => {
    writeToStorage(storageKey, history);
  }, [storageKey, history]);

  const addMeasurement = useCallback((entry) => {
    setHistory((prev) => {
      const next = [
        ...prev,
        {
          id: crypto.randomUUID(),
          date: new Date().toISOString(),
          ...entry,
        },
      ];
      return next.sort((a, b) => new Date(a.date) - new Date(b.date));
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const sorted = useMemo(
    () => [...history].sort((a, b) => new Date(a.date) - new Date(b.date)),
    [history]
  );

  const latest = sorted.length > 0 ? sorted[sorted.length - 1] : null;
  const previous = sorted.length > 1 ? sorted[sorted.length - 2] : null;

  return { history: sorted, addMeasurement, clearHistory, latest, previous };
}
