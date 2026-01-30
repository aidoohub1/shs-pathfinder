import { useSearchParams, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { quizService } from "../services/quizService";
import { buildFeatureSummary } from "../utils/featureSummary";

export default function Results() {
  const [searchParams] = useSearchParams();
  const attemptId = searchParams.get("attempt");
  const { profile } = useApp();

  if (!profile?.user) {
    return (
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <p style={{ color: "var(--color-text-muted)" }}>Loading…</p>
      </div>
    );
  }

  let featureSummary = profile.featureSummary;
  if (attemptId && attemptId !== profile.lastAttemptId) {
    const attempt = quizService.getAttemptById(attemptId);
    if (attempt) {
      const subjectQuestions = quizService.getSubjectQuestions();
      const psychometricQuestions = quizService.getPsychometricQuestions();
      featureSummary = buildFeatureSummary(
        subjectQuestions,
        psychometricQuestions,
        attempt.subjectAnswers,
        attempt.psychometricAnswers,
        attempt.completedAt
      );
    }
  }

  if (!featureSummary) {
    return (
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <p style={{ color: "var(--color-text-muted)" }}>No results yet. Complete the onboarding quiz first.</p>
        <Link to="/dashboard/onboarding" style={{ color: "var(--color-primary)", fontWeight: 600 }}>Start onboarding quiz</Link>
      </div>
    );
  }

  const { topicScores, traitScores, preferences, avgTimePerSubjectQuestionMs, avgTimePerPsychometricQuestionMs, subjectAccuracy } = featureSummary;

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem 3rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/dashboard" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>← Dashboard</Link>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginTop: "0.5rem" }}>Results</h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>Your topic and trait scores and feature summary.</p>
      </div>

      <section style={{ background: "var(--color-bg-card)", borderRadius: "var(--radius-lg)", padding: "1.25rem", marginBottom: "1.25rem", border: "1px solid var(--color-border)", boxShadow: "0 2px 8px var(--color-shadow)" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: "0.75rem" }}>Topic scores (%)</h2>
        <ul style={{ margin: 0, paddingLeft: "1.25rem" }}>
          {(Object.entries(topicScores) as [keyof typeof topicScores, number][]).map(([topic, score]) => (
            <li key={topic} style={{ marginBottom: "0.35rem" }}>{topic}: {score}%</li>
          ))}
        </ul>
      </section>

      <section style={{ background: "var(--color-bg-card)", borderRadius: "var(--radius-lg)", padding: "1.25rem", marginBottom: "1.25rem", border: "1px solid var(--color-border)", boxShadow: "0 2px 8px var(--color-shadow)" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: "0.75rem" }}>Trait scores (1–5 avg)</h2>
        <ul style={{ margin: 0, paddingLeft: "1.25rem" }}>
          {(Object.entries(traitScores) as [keyof typeof traitScores, number][]).map(([trait, score]) => (
            <li key={trait} style={{ marginBottom: "0.35rem" }}>{trait.replace("_", " ")}: {score}</li>
          ))}
        </ul>
      </section>

      <section style={{ background: "var(--color-bg-card)", borderRadius: "var(--radius-lg)", padding: "1.25rem", marginBottom: "1.25rem", border: "1px solid var(--color-border)", boxShadow: "0 2px 8px var(--color-shadow)" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: "0.75rem" }}>Feature summary</h2>
        <p style={{ margin: "0.25rem 0" }}><strong>Preferences:</strong> {preferences.join(", ")}</p>
        <p style={{ margin: "0.25rem 0" }}><strong>Subject accuracy:</strong> {(subjectAccuracy * 100).toFixed(1)}%</p>
        <p style={{ margin: "0.25rem 0" }}><strong>Avg time per subject question:</strong> {avgTimePerSubjectQuestionMs} ms</p>
        <p style={{ margin: "0.25rem 0" }}><strong>Avg time per psychometric question:</strong> {avgTimePerPsychometricQuestionMs} ms</p>
      </section>

      <Link to="/dashboard/recommendations" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "var(--color-primary)", color: "white", borderRadius: "var(--radius-md)", textDecoration: "none", fontWeight: 600 }}>View recommendations</Link>
    </div>
  );
}
