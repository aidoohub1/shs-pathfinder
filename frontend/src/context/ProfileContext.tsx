import { createContext, useContext, useCallback, useState, useEffect, type ReactNode } from "react";

const STORAGE_KEY = "shs-pathfinder-profile";

export type StudentProfile = {
  user: { name: string; email: string } | null;
  quizAnswers: Record<number, string>;
  wassceGrades: Record<string, string>;
  programs: Array<{ name: string; match: number; reason: string }>;
  quizCompletedAt: string | null;
  wassceSavedAt: string | null;
};

const defaultProfile: StudentProfile = {
  user: null,
  quizAnswers: {},
  wassceGrades: {},
  programs: [],
  quizCompletedAt: null,
  wassceSavedAt: null,
};

export function loadStoredProfile(): StudentProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultProfile };
    const parsed = JSON.parse(raw) as StudentProfile;
    return {
      user: parsed.user ?? null,
      quizAnswers: parsed.quizAnswers ?? {},
      wassceGrades: parsed.wassceGrades ?? {},
      programs: parsed.programs ?? [],
      quizCompletedAt: parsed.quizCompletedAt ?? null,
      wassceSavedAt: parsed.wassceSavedAt ?? null,
    };
  } catch {
    return { ...defaultProfile };
  }
}

function saveProfile(profile: StudentProfile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore
  }
}

type ProfileContextValue = {
  profile: StudentProfile;
  setUser: (user: { name: string; email: string }) => void;
  setProfile: (profile: StudentProfile) => void;
  updateQuizAnswers: (answers: Record<number, string>) => void;
  updateWassceGrades: (grades: Record<string, string>) => void;
  setPrograms: (programs: Array<{ name: string; match: number; reason: string }>) => void;
  clearProfile: () => void;
  isLoggedIn: boolean;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<StudentProfile>(defaultProfile);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProfileState(loadStoredProfile());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveProfile(profile);
  }, [profile, hydrated]);

  const setUser = useCallback((user: { name: string; email: string }) => {
    setProfileState((p) => ({ ...p, user }));
  }, []);

  const setProfile = useCallback((profile: StudentProfile) => {
    setProfileState(profile);
  }, []);

  const updateQuizAnswers = useCallback((quizAnswers: Record<number, string>) => {
    setProfileState((p) => ({
      ...p,
      quizAnswers,
      quizCompletedAt: new Date().toISOString(),
    }));
  }, []);

  const updateWassceGrades = useCallback((wassceGrades: Record<string, string>) => {
    setProfileState((p) => ({
      ...p,
      wassceGrades: { ...p.wassceGrades, ...wassceGrades },
      wassceSavedAt: new Date().toISOString(),
    }));
  }, []);

  const setPrograms = useCallback((programs: Array<{ name: string; match: number; reason: string }>) => {
    setProfileState((p) => ({ ...p, programs }));
  }, []);

  const clearProfile = useCallback(() => {
    setProfileState({ ...defaultProfile });
  }, []);

  const value: ProfileContextValue = {
    profile,
    setUser,
    setProfile,
    updateQuizAnswers,
    updateWassceGrades,
    setPrograms,
    clearProfile,
    isLoggedIn: !!profile.user,
  };

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
}
