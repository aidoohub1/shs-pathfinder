/** SmartTrack MVP – strict types, no any */

export type Track = "Science" | "Arts" | "Business" | "General";

export type TopicTag =
  | "Math/Algebra"
  | "English/Comprehension"
  | "Science/Biology"
  | "Logic";

export type TraitTag =
  | "conscientiousness"
  | "curiosity"
  | "social_orientation"
  | "risk_tolerance";

export interface WasseGrades {
  [subject: string]: string;
}

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  school: string;
  track: Track;
  wassceGrades?: WasseGrades;
  createdAt: string;
}

export interface SubjectQuestion {
  id: string;
  topic: TopicTag;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface PsychometricQuestion {
  id: string;
  trait: TraitTag;
  question: string;
  scaleLabels?: { low: string; high: string };
}

export interface SubjectAnswer {
  questionId: string;
  selectedIndex: number;
  timeMs: number;
}

export interface PsychometricAnswer {
  questionId: string;
  value: number;
  timeMs: number;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  startedAt: string;
  completedAt: string;
  subjectAnswers: SubjectAnswer[];
  psychometricAnswers: PsychometricAnswer[];
  totalTimeMs: number;
}

export interface FeatureSummary {
  topicScores: Record<TopicTag, number>;
  traitScores: Record<TraitTag, number>;
  preferences: string[];
  avgTimePerSubjectQuestionMs: number;
  avgTimePerPsychometricQuestionMs: number;
  subjectAccuracy: number;
  completedAt: string;
}

export interface ProgramRecommendation {
  id: string;
  name: string;
  reason: string;
  matchScore: number;
}

export interface FeedbackRecord {
  id: string;
  timestamp: string;
  accurate: boolean;
  comment?: string;
}

export interface UserProfile {
  user: User;
  featureSummary: FeatureSummary | null;
  lastAttemptId: string | null;
  attemptIds: string[];
}
