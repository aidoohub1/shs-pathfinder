import type { QuizAttempt } from "../types";
import { getItem, setItem, STORAGE_KEYS } from "./storage";
import { generateId } from "../utils/id";
import { subjectQuestions } from "../data/subjectQuestions";
import { psychometricQuestions } from "../data/psychometricQuestions";

/** In production: questions from API; attempts POST to server */
export interface QuizService {
  getSubjectQuestions(): typeof subjectQuestions;
  getPsychometricQuestions(): typeof psychometricQuestions;
  saveAttempt(attempt: Omit<QuizAttempt, "id">): QuizAttempt;
  getAttemptsByUser(userId: string): QuizAttempt[];
  getAttemptById(attemptId: string): QuizAttempt | null;
}

function getAttempts(): QuizAttempt[] {
  return getItem<QuizAttempt[]>(STORAGE_KEYS.ATTEMPTS) ?? [];
}

function saveAttempts(attempts: QuizAttempt[]): void {
  setItem(STORAGE_KEYS.ATTEMPTS, attempts);
}

export const quizService: QuizService = {
  getSubjectQuestions() {
    return subjectQuestions;
  },
  getPsychometricQuestions() {
    return psychometricQuestions;
  },
  saveAttempt(attempt) {
    const full: QuizAttempt = { ...attempt, id: generateId() };
    const attempts = getAttempts();
    attempts.push(full);
    saveAttempts(attempts);
    return full;
  },
  getAttemptsByUser(userId) {
    return getAttempts().filter((a) => a.userId === userId).reverse();
  },
  getAttemptById(attemptId) {
    return getAttempts().find((a) => a.id === attemptId) ?? null;
  },
};
