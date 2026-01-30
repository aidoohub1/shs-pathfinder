import {
  createContext,
  useContext,
  useCallback,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { UserProfile, FeatureSummary, QuizAttempt } from "../types";
import { authService } from "../services/authService";
import { profileService } from "../services/profileService";
import { quizService } from "../services/quizService";

type AppContextValue = {
  profile: UserProfile | null;
  attempts: QuizAttempt[];
  setProfile: (p: UserProfile | null) => void;
  refreshProfile: () => void;
  refreshAttempts: () => void;
  isLoggedIn: boolean;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);

  const refreshProfile = useCallback(() => {
    const p = profileService.getProfile();
    setProfileState(p);
  }, []);

  const refreshAttempts = useCallback(() => {
    const user = authService.getCurrentUser();
    if (!user) {
      setAttempts([]);
      return;
    }
    setAttempts(quizService.getAttemptsByUser(user.id));
  }, []);

  useEffect(() => {
    refreshProfile();
    refreshAttempts();
  }, [refreshProfile, refreshAttempts]);

  const setProfile = useCallback((p: UserProfile | null) => {
    setProfileState(p);
  }, []);

  const value: AppContextValue = {
    profile,
    attempts,
    setProfile,
    refreshProfile,
    refreshAttempts,
    isLoggedIn: !!profile?.user,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
