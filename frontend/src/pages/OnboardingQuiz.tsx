import { useState, useRef, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { authService } from "../services/authService";
import { quizService } from "../services/quizService";
import { profileService } from "../services/profileService";
import { buildFeatureSummary } from "../utils/featureSummary";
import type { SubjectAnswer, PsychometricAnswer } from "../types";

type Phase = "subject" | "psychometric" | "done";

export default function OnboardingQuiz() {
  const navigate = useNavigate();
  const { refreshProfile, refreshAttempts } = useApp();
  const [phase, setPhase] = useState<Phase>("subject");
  const [subjectIndex, setSubjectIndex] = useState(0);
  const [psychIndex, setPsychIndex] = useState(0);
  const [subjectAnswers, setSubjectAnswers] = useState<SubjectAnswer[]>([]);
  const [psychometricAnswers, setPsychometricAnswers] = useState<PsychometricAnswer[]>([]);
  const [error, setError] = useState("");
  const questionStartRef = useRef<number>(Date.now());
  const quizStartRef = useRef<number>(Date.now());

  const subjectQuestions = quizService.getSubjectQuestions();
  const psychometricQuestions = quizService.getPsychometricQuestions();

  const currentSubjectQ = subjectQuestions[subjectIndex];
  const currentPsychQ = psychometricQuestions[psychIndex];

  const recordSubjectAnswer = useCallback((selectedIndex: number) => {
    const timeMs = Date.now() - questionStartRef.current;
    setSubjectAnswers((prev) => [...prev, { questionId: currentSubjectQ.id, selectedIndex, timeMs }]);
    questionStartRef.current = Date.now();
    if (subjectIndex < subjectQuestions.length - 1) setSubjectIndex((i) => i + 1);
    else setPhase("psychometric");
  }, [currentSubjectQ?.id, subjectIndex, subjectQuestions.length]);

  const recordPsychometricAnswer = useCallback((value: number) => {
    const timeMs = Date.now() - questionStartRef.current;
    setPsychometricAnswers((prev) => [...prev, { questionId: currentPsychQ.id, value, timeMs }]);
    questionStartRef.current = Date.now();
    if (psychIndex < psychometricQuestions.length - 1) setPsychIndex((i) => i + 1);
    else setPhase("done");
  }, [currentPsychQ?.id, psychIndex, psychometricQuestions.length]);

  const handleSubmit = useCallback(() => {
    const user = authService.getCurrentUser();
    if (!user) {
      setError("You must be logged in.");
      return;
    }
    const completedAt = new Date().toISOString();
    const totalTimeMs = Date.now() - quizStartRef.current;
    const attempt = quizService.saveAttempt({
      userId: user.id,
      startedAt: new Date(quizStartRef.current).toISOString(),
      completedAt,
      subjectAnswers,
      psychometricAnswers,
      totalTimeMs,
    });
    const summary = buildFeatureSummary(
      subjectQuestions,
      psychometricQuestions,
      subjectAnswers,
      psychometricAnswers,
      completedAt
    );
    profileService.updateFeatureSummary(summary, attempt.id);
    profileService.addAttemptId(attempt.id);
    refreshProfile();
    refreshAttempts();
    navigate(`/dashboard/results?attempt=${attempt.id}`, { replace: true });
  }, [subjectAnswers, psychometricAnswers, subjectQuestions, psychometricQuestions, navigate, refreshProfile, refreshAttempts]);

  if (!currentSubjectQ && phase === "subject") return null;
  if (!currentPsychQ && phase === "psychometric") return null;

  return (
    <div style={{ maxWidth: 620, margin: "0 auto", padding: "2rem 1.5rem 3rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/dashboard" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>← Dashboard</Link>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginTop: "0.5rem" }}>Onboarding Quiz</h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
          {phase === "subject" && `Subject quiz: question ${subjectIndex + 1} of ${subjectQuestions.length}`}
          {phase === "psychometric" && `Psychometric: question ${psychIndex + 1} of ${psychometricQuestions.length}`}
          {phase === "done" && "All done. Submit to see your results."}
        </p>
      </div>

      {error && (
        <div style={{ marginBottom: "1rem", padding: "0.75rem", background: "var(--color-accent-light)", color: "var(--color-accent)", borderRadius: "var(--radius-md)", fontSize: "0.9rem" }}>{error}</div>
      )}

      {phase === "subject" && currentSubjectQ && (
        <div style={{ background: "var(--color-bg-card)", borderRadius: "var(--radius-lg)", padding: "1.5rem", boxShadow: "0 4px 20px var(--color-shadow-lg)", border: "1px solid var(--color-border)" }}>
          <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>Topic: {currentSubjectQ.topic}</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "1rem" }}>{currentSubjectQ.question}</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {currentSubjectQ.options.map((opt, i) => (
              <button key={i} type="button" onClick={() => recordSubjectAnswer(i)} style={{ padding: "0.85rem 1rem", textAlign: "left", background: "var(--color-surface)", color: "var(--color-text)", border: "1px solid var(--color-border)", fontWeight: 500, borderRadius: "var(--radius-md)" }}>{opt}</button>
            ))}
          </div>
        </div>
      )}

      {phase === "psychometric" && currentPsychQ && (
        <div style={{ background: "var(--color-bg-card)", borderRadius: "var(--radius-lg)", padding: "1.5rem", boxShadow: "0 4px 20px var(--color-shadow-lg)", border: "1px solid var(--color-border)" }}>
          <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.5rem" }}>Trait: {currentPsychQ.trait.replace("_", " ")}</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "1rem" }}>{currentPsychQ.question}</h2>
          {currentPsychQ.scaleLabels && <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "0.75rem" }}>1 = {currentPsychQ.scaleLabels.low}, 5 = {currentPsychQ.scaleLabels.high}</p>}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" onClick={() => recordPsychometricAnswer(n)} style={{ padding: "0.75rem 1rem", minWidth: 44, background: "var(--color-surface)", color: "var(--color-text)", border: "1px solid var(--color-border)", fontWeight: 600, borderRadius: "var(--radius-md)" }}>{n}</button>
            ))}
          </div>
        </div>
      )}

      {phase === "done" && (
        <div style={{ background: "var(--color-success-light)", color: "var(--color-success)", padding: "1.5rem", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-success)", marginBottom: "1rem" }}>
          <p style={{ margin: 0, fontWeight: 600 }}>Quiz complete. Submit to see your feature summary and recommendations.</p>
        </div>
      )}

      {phase === "done" && (
        <button type="button" onClick={handleSubmit} style={{ marginTop: "1rem", padding: "0.85rem 1.5rem", background: "var(--color-primary)", color: "white", fontWeight: 600, fontSize: "1rem", borderRadius: "var(--radius-md)" }}>Submit and view results</button>
      )}
    </div>
  );
}
