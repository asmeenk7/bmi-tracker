import { useCallback, useEffect, useState } from 'react';

const PROFILES_KEY = 'bmi-tracker:profiles';
const LEGACY_HISTORY_KEY = 'bmi-tracker:history';
const SCHEMA_VERSION = 1;

function createProfile(name) {
  return { id: crypto.randomUUID(), name, createdAt: new Date().toISOString() };
}

// First run: create a default profile, migrating any pre-multi-profile
// history (stored under the old single-user key) so existing data isn't lost.
function initializeProfiles() {
  const profile = createProfile('You');
  try {
    const legacyRaw = window.localStorage.getItem(LEGACY_HISTORY_KEY);
    if (legacyRaw) {
      window.localStorage.setItem(`bmi-tracker:history:${profile.id}`, legacyRaw);
    }
  } catch {
    // localStorage unavailable — nothing to migrate
  }
  return { profiles: [profile], activeProfileId: profile.id };
}

function readProfilesState() {
  try {
    const raw = window.localStorage.getItem(PROFILES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        parsed.version === SCHEMA_VERSION &&
        Array.isArray(parsed.profiles) &&
        parsed.profiles.length > 0
      ) {
        const activeProfileId = parsed.profiles.some((p) => p.id === parsed.activeProfileId)
          ? parsed.activeProfileId
          : parsed.profiles[0].id;
        return { profiles: parsed.profiles, activeProfileId };
      }
    }
  } catch {
    // fall through to initialization
  }
  return initializeProfiles();
}

function writeProfilesState(state) {
  try {
    window.localStorage.setItem(
      PROFILES_KEY,
      JSON.stringify({ version: SCHEMA_VERSION, profiles: state.profiles, activeProfileId: state.activeProfileId })
    );
  } catch {
    // localStorage unavailable (private mode, quota exceeded) — fail silently
  }
}

export function useProfiles() {
  const [state, setState] = useState(readProfilesState);

  useEffect(() => {
    writeProfilesState(state);
  }, [state]);

  const addProfile = useCallback((name) => {
    const profile = createProfile(name?.trim() || 'New profile');
    setState((s) => ({ profiles: [...s.profiles, profile], activeProfileId: profile.id }));
    return profile.id;
  }, []);

  const renameProfile = useCallback((id, name) => {
    const trimmed = name?.trim();
    if (!trimmed) return;
    setState((s) => ({
      ...s,
      profiles: s.profiles.map((p) => (p.id === id ? { ...p, name: trimmed } : p)),
    }));
  }, []);

  const deleteProfile = useCallback((id) => {
    setState((s) => {
      if (s.profiles.length <= 1) return s;
      const profiles = s.profiles.filter((p) => p.id !== id);
      const activeProfileId = s.activeProfileId === id ? profiles[0].id : s.activeProfileId;
      try {
        window.localStorage.removeItem(`bmi-tracker:history:${id}`);
        window.localStorage.removeItem(`bmi-tracker:goal:${id}`);
      } catch {
        // localStorage unavailable — nothing to clean up
      }
      return { profiles, activeProfileId };
    });
  }, []);

  const switchProfile = useCallback((id) => {
    setState((s) => (s.profiles.some((p) => p.id === id) ? { ...s, activeProfileId: id } : s));
  }, []);

  return {
    profiles: state.profiles,
    activeProfileId: state.activeProfileId,
    addProfile,
    renameProfile,
    deleteProfile,
    switchProfile,
  };
}
