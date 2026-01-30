import type { SubjectQuestion, SubjectAnswer, PsychometricQuestion, PsychometricAnswer, TopicTag, TraitTag } from "../types";

export function computeTopicScores(
  questions: SubjectQuestion[],
  answers: SubjectAnswer[]
): Record<TopicTag, number> {
  const topicCorrect: Record<string, { correct: number; total: number }> = {};
  const tags: TopicTag[] = ["Math/Algebra", "English/Comprehension", "Science/Biology", "Logic"];
  tags.forEach((t) => {
    topicCorrect[t] = { correct: 0, total: 0 };
  });

  const answerMap = new Map(answers.map((a) => [a.questionId, a]));

  questions.forEach((q) => {
    const a = answerMap.get(q.id);
    topicCorrect[q.topic].total += 1;
    if (a !== undefined && a.selectedIndex === q.correctIndex) {
      topicCorrect[q.topic].correct += 1;
    }
  });

  const result: Record<TopicTag, number> = {} as Record<TopicTag, number>;
  tags.forEach((t) => {
    const { correct, total } = topicCorrect[t];
    result[t] = total > 0 ? Math.round((correct / total) * 100) : 0;
  });
  return result;
}

export function computeTraitScores(
  questions: PsychometricQuestion[],
  answers: PsychometricAnswer[]
): Record<TraitTag, number> {
  const traitSums: Record<string, { sum: number; count: number }> = {};
  const traits: TraitTag[] = ["conscientiousness", "curiosity", "social_orientation", "risk_tolerance"];
  traits.forEach((t) => {
    traitSums[t] = { sum: 0, count: 0 };
  });

  const answerMap = new Map(answers.map((a) => [a.questionId, a]));

  questions.forEach((q) => {
    const a = answerMap.get(q.id);
    if (a !== undefined && a.value >= 1 && a.value <= 5) {
      traitSums[q.trait].sum += a.value;
      traitSums[q.trait].count += 1;
    }
  });

  const result: Record<TraitTag, number> = {} as Record<TraitTag, number>;
  traits.forEach((t) => {
    const { sum, count } = traitSums[t];
    result[t] = count > 0 ? Math.round((sum / count) * 10) / 10 : 0;
  });
  return result;
}

export function overallSubjectAccuracy(
  questions: SubjectQuestion[],
  answers: SubjectAnswer[]
): number {
  if (questions.length === 0) return 0;
  let correct = 0;
  const answerMap = new Map(answers.map((a) => [a.questionId, a]));
  questions.forEach((q) => {
    const a = answerMap.get(q.id);
    if (a !== undefined && a.selectedIndex === q.correctIndex) correct += 1;
  });
  return correct / questions.length;
}
