import type { UserProfile, User, FeatureSummary } from "../types";
import { getItem, setItem, STORAGE_KEYS } from "./storage";
import { authService } from "./authService";

/** In production: replace with GET/PATCH /profile, etc. */
export interface ProfileService {
  getProfile(): UserProfile | null;
  updateFeatureSummary(summary: FeatureSummary, attemptId: string): void;
  addAttemptId(attemptId: string): void;
}

function getProfiles(): Record<string, Omit<UserProfile, "user">> {
  return getItem<Record<string, Omit<UserProfile, "user">>>(STORAGE_KEYS.PROFILES) ?? {};
}

function saveProfiles(profiles: Record<string, Omit<UserProfile, "user">>): void {
  setItem(STORAGE_KEYS.PROFILES, profiles);
}

export const profileService: ProfileService = {
  getProfile() {
    const user = authService.getCurrentUser();
    if (!user) return null;
    const profiles = getProfiles();
    const data = profiles[user.id];
    if (!data) {
      return {
        user,
        featureSummary: null,
        lastAttemptId: null,
        attemptIds: [],
      };
    }
    return {
      user,
      featureSummary: data.featureSummary,
      lastAttemptId: data.lastAttemptId,
      attemptIds: data.attemptIds ?? [],
    };
  },

  updateFeatureSummary(summary: FeatureSummary, attemptId: string) {
    const user = authService.getCurrentUser();
    if (!user) return;
    const profiles = getProfiles();
    const data = profiles[user.id] ?? {
      featureSummary: null,
      lastAttemptId: null,
      attemptIds: [],
    };
    data.featureSummary = summary;
    data.lastAttemptId = attemptId;
    if (!data.attemptIds) data.attemptIds = [];
    if (!data.attemptIds.includes(attemptId)) data.attemptIds.push(attemptId);
    profiles[user.id] = data;
    saveProfiles(profiles);
  },

  addAttemptId(attemptId: string) {
    const user = authService.getCurrentUser();
    if (!user) return;
    const profiles = getProfiles();
    const data = profiles[user.id] ?? {
      featureSummary: null,
      lastAttemptId: null,
      attemptIds: [],
    };
    if (!data.attemptIds) data.attemptIds = [];
    if (!data.attemptIds.includes(attemptId)) data.attemptIds.push(attemptId);
    data.lastAttemptId = attemptId;
    profiles[user.id] = data;
    saveProfiles(profiles);
  },
};
