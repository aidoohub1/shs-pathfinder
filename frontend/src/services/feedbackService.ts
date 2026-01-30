import type { FeedbackRecord } from "../types";
import { getItem, setItem, STORAGE_KEYS } from "./storage";
import { generateId } from "../utils/id";

/** Anonymized feedback for model improvement. In production: POST to API. */
export interface FeedbackService {
  submit(accurate: boolean, comment?: string): FeedbackRecord;
  getAll(): FeedbackRecord[];
}

function getFeedbackList(): FeedbackRecord[] {
  return getItem<FeedbackRecord[]>(STORAGE_KEYS.FEEDBACK) ?? [];
}

function saveFeedbackList(list: FeedbackRecord[]): void {
  setItem(STORAGE_KEYS.FEEDBACK, list);
}

export const feedbackService: FeedbackService = {
  submit(accurate, comment) {
    const record: FeedbackRecord = {
      id: generateId(),
      timestamp: new Date().toISOString(),
      accurate,
      comment: comment?.trim() || undefined,
    };
    const list = getFeedbackList();
    list.push(record);
    saveFeedbackList(list);
    return record;
  },
  getAll() {
    return getFeedbackList();
  },
};
