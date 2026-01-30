import type { FeatureSummary, ProgramRecommendation, TopicTag, TraitTag } from "../types";
import { generateId } from "../utils/id";

/**
 * Rule-based recommendations – easy to read and replace with ML later.
 * Returns top 3 programs with reasons derived from feature summary.
 */
export function getRecommendations(summary: FeatureSummary): ProgramRecommendation[] {
  const rules: Array<{
    name: string;
    score: number;
    reason: string;
  }> = [];

  const { topicScores, traitScores, preferences, subjectAccuracy } = summary;

  // Strong Math/Algebra + Logic → STEM
  const mathScore = topicScores["Math/Algebra"] ?? 0;
  const logicScore = topicScores["Logic"] ?? 0;
  const scienceScore = topicScores["Science/Biology"] ?? 0;
  const englishScore = topicScores["English/Comprehension"] ?? 0;

  if (mathScore >= 70 && (logicScore >= 60 || scienceScore >= 60)) {
    rules.push({
      name: "Computer Science / Engineering",
      score: Math.min(95, 60 + mathScore / 5 + logicScore / 10),
      reason: "Strong performance in Math and Logic; well-suited for analytical and technical programs.",
    });
  }

  if (scienceScore >= 65 && (mathScore >= 50 || logicScore >= 50)) {
    rules.push({
      name: "Medicine / Health Sciences",
      score: Math.min(92, 55 + scienceScore / 5 + (traitScores.conscientiousness ?? 0) * 5),
      reason: "Strong Science/Biology and conscientiousness; good fit for health and life sciences.",
    });
  }

  const curiosity = traitScores.curiosity ?? 0;
  const social = traitScores.social_orientation ?? 0;
  const risk = traitScores.risk_tolerance ?? 0;

  if (englishScore >= 60 && social >= 3.5) {
    rules.push({
      name: "Law / Humanities / Social Work",
      score: Math.min(90, 50 + englishScore / 5 + social * 8),
      reason: "Strong comprehension and social orientation; suited to people-focused and communication-heavy programs.",
    });
  }

  if (mathScore >= 55 && (curiosity >= 3.5 || risk >= 3)) {
    rules.push({
      name: "Business / Economics",
      score: Math.min(88, 50 + mathScore / 5 + (curiosity + risk) * 5),
      reason: "Quantitative ability with curiosity or risk tolerance; good fit for business and economics.",
    });
  }

  if (scienceScore >= 55 && curiosity >= 3) {
    rules.push({
      name: "Natural Sciences / Research",
      score: Math.min(87, 50 + scienceScore / 5 + curiosity * 8),
      reason: "Science strength and curiosity; suited to research and natural sciences.",
    });
  }

  // Fallback: general programs based on top topic
  const topicEntries = Object.entries(topicScores) as [TopicTag, number][];
  const topTopic = topicEntries.sort((a, b) => b[1] - a[1])[0];
  if (rules.length < 3 && topTopic) {
    const [tag, score] = topTopic;
    if (score >= 50) {
      const label = tag.split("/")[0];
      rules.push({
        name: `General (${label}-oriented)`,
        score: Math.min(75, 40 + score / 2),
        reason: `Your strongest area is ${tag}; consider exploring ${label}-related programs further.`,
      });
    }
  }

  if (rules.length === 0) {
    rules.push({
      name: "General Arts / Sciences",
      score: 70,
      reason: "Complete more of the onboarding quiz and add WASSCE data for sharper recommendations.",
    });
  }

  // Sort by score desc, take top 3, assign ids
  const sorted = rules
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => ({
      id: generateId(),
      name: r.name,
      reason: r.reason,
      matchScore: Math.round(r.score),
    }));

  return sorted;
}
