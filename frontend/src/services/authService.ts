import type { User } from "../types";
import { simpleHash } from "../utils/hash";
import { generateId } from "../utils/id";
import { getItem, setItem, removeItem, STORAGE_KEYS } from "./storage";

/** In production: replace with API calls (POST /register, POST /login, etc.) */
export interface AuthService {
  register(params: {
    email: string;
    password: string;
    name: string;
    school: string;
    track: User["track"];
    wassceGrades?: User["wassceGrades"];
  }): User | { error: string };
  login(email: string, password: string): User | { error: string };
  logout(): void;
  getCurrentUser(): User | null;
}

function getUsers(): User[] {
  return getItem<User[]>(STORAGE_KEYS.USERS) ?? [];
}

function saveUsers(users: User[]): void {
  setItem(STORAGE_KEYS.USERS, users);
}

export const authService: AuthService = {
  register(params) {
    const users = getUsers();
    const emailLower = params.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === emailLower)) {
      return { error: "An account with this email already exists." };
    }
    const user: User = {
      id: generateId(),
      email: params.email.trim(),
      passwordHash: simpleHash(params.password),
      name: params.name.trim(),
      school: params.school.trim(),
      track: params.track,
      wassceGrades: params.wassceGrades,
      createdAt: new Date().toISOString(),
    };
    users.push(user);
    saveUsers(users);
    setItem(STORAGE_KEYS.SESSION, user.id);
    return user;
  },

  login(email, password) {
    // MVP bypass: accept any email with password "1234" to reach dashboard
    if (password === "1234") {
      const users = getUsers();
      const emailLower = email.trim().toLowerCase();
      let user = users.find((u) => u.email.toLowerCase() === emailLower);
      if (!user) {
        user = {
          id: generateId(),
          email: email.trim(),
          passwordHash: simpleHash("1234"),
          name: "Demo User",
          school: "",
          track: "General",
          createdAt: new Date().toISOString(),
        };
        users.push(user);
        saveUsers(users);
      }
      setItem(STORAGE_KEYS.SESSION, user.id);
      return user;
    }
    const users = getUsers();
    const emailLower = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === emailLower);
    if (!user) return { error: "No account found with this email." };
    if (user.passwordHash !== simpleHash(password)) {
      return { error: "Incorrect password." };
    }
    setItem(STORAGE_KEYS.SESSION, user.id);
    return user;
  },

  logout() {
    removeItem(STORAGE_KEYS.SESSION);
  },

  getCurrentUser() {
    const sessionId = getItem<string>(STORAGE_KEYS.SESSION);
    if (!sessionId) return null;
    const users = getUsers();
    return users.find((u) => u.id === sessionId) ?? null;
  },
};
