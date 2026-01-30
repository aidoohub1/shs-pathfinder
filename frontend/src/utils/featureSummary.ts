import type {
  FeatureSummary,
  SubjectAnswer,
  PsychometricAnswer,
  TopicTag,
  TraitTag,
} from "../types";
import {
  computeTopicScores,
  computeTraitScores,
  overallSubjectAccuracy,
} from "./scoreCalculation";
import type { SubjectQuestion } from "../types";
import type { PsychometricQuestion } from "../types";

export function buildFeatureSummary(
  subjectQuestions: SubjectQuestion[],
  psychometricQuestions: PsychometricQuestion[],
  subjectAnswers: SubjectAnswer[],
  psychometricAnswers: PsychometricAnswer[],
  completedAt: string
): FeatureSummary {
  const topicScores = computeTopicScores(subjectQuestions, subjectAnswers);
  const traitScores = computeTraitScores(psychometricQuestions, psychometricAnswers);
  const subjectAccuracy = overallSubjectAccuracy(subjectQuestions, subjectAnswers);

  const subjectTimeTotal = subjectAnswers.reduce((s, a) => s + a.timeMs, 0);
  const psychTimeTotal = psychometricAnswers.reduce((s, a) => s + a.timeMs, 0);

  const avgTimePerSubjectQuestionMs =
    subjectAnswers.length > 0 ? Math.round(subjectTimeTotal / subjectAnswers.length) : 0;
  const avgTimePerPsychometricQuestionMs =
    psychometricAnswers.length > 0
      ? Math.round(psychTimeTotal / psychometricAnswers.length)
      : 0;

  // Derive simple preferences from trait peaks for MVP
  const preferences: string[] = [];
  const traitEntries = Object.entries(traitScores) as [TraitTag, number][];
  const sorted = [...traitEntries].sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] >= 3.5) preferences.push(sorted[0][0].replace("_", " "));
  if (sorted[1][1] >= 3.5 && sorted[1][0] !== sorted[0][0]) preferences.push(sorted[1][0].replace("_", " "));

  const topTopic = (Object.entries(topicScores) as [TopicTag, number][]).sort(
    (a, b) => b[1] - a[1]
  )[0];
  if (topTopic && topTopic[1] >= 50) preferences.push(topTopic[0].split("/")[0].toLowerCase());

  return {
    topicScores,
    traitScores,
    preferences: preferences.length > 0 ? preferences : ["general"],
    avgTimePerSubjectQuestionMs,
    avgTimePerPsychometricQuestionMs,
    subjectAccuracy,
    completedAt,
  };
}
