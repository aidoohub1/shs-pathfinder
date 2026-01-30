/** Local storage keys – swap to API base URL / endpoints later */
const PREFIX = "smarttrack_";

export const STORAGE_KEYS = {
  USERS: PREFIX + "users",
  SESSION: PREFIX + "session",
  ATTEMPTS: PREFIX + "attempts",
  PROFILES: PREFIX + "profiles",
  FEEDBACK: PREFIX + "feedback",
} as const;

export function getItem<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function removeItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}
