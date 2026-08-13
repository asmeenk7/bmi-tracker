import { createContext, useContext } from 'react';
import { useProfiles } from '../hooks/useProfiles.js';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const value = useProfiles();
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfileContext() {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error('useProfileContext must be used within a ProfileProvider');
  }
  return ctx;
}
