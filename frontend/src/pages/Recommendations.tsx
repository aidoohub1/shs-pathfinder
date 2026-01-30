import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { getRecommendations } from "../services/recommendationService";
import { feedbackService } from "../services/feedbackService";

export default function Recommendations() {
  const { profile } = useApp();
  const [accurate, setAccurate] = useState<boolean | null>(null);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!profile?.user) {
    return (
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <p style={{ color: "var(--color-text-muted)" }}>Loading…</p>
      </div>
    );
  }

  const featureSummary = profile.featureSummary;
  if (!featureSummary) {
    return (
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <p style={{ color: "var(--color-text-muted)" }}>Complete the onboarding quiz to see recommendations.</p>
        <Link to="/dashboard/onboarding" style={{ color: "var(--color-primary)", fontWeight: 600 }}>Start onboarding quiz</Link>
      </div>
    );
  }

  const programs = getRecommendations(featureSummary);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (accurate === null) return;
    feedbackService.submit(accurate, comment.trim() || undefined);
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem 3rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/dashboard" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>← Dashboard</Link>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginTop: "0.5rem" }}>Recommendations</h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>Top 3 university programs based on your feature summary. Your feedback helps us improve.</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
        {programs.map((prog) => (
          <div key={prog.id} style={{ background: "var(--color-bg-card)", borderRadius: "var(--radius-lg)", padding: "1.25rem", border: "1px solid var(--color-border)", boxShadow: "0 2px 8px var(--color-shadow)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", margin: 0 }}>{prog.name}</h2>
              <span style={{ background: "var(--color-primary-light)", color: "var(--color-primary)", padding: "0.35rem 0.75rem", borderRadius: "var(--radius-sm)", fontWeight: 700, fontSize: "0.9rem" }}>{prog.matchScore}% match</span>
            </div>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.9rem", lineHeight: 1.5 }}>{prog.reason}</p>
          </div>
        ))}
      </div>

      <section style={{ background: "var(--color-surface)", borderRadius: "var(--radius-lg)", padding: "1.25rem", border: "1px solid var(--color-border)" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: "0.75rem" }}>Is this accurate?</h2>
        <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)", marginBottom: "1rem" }}>Your anonymized feedback helps us improve the model.</p>
        {submitted ? (
          <p style={{ color: "var(--color-success)", fontWeight: 500 }}>Thank you. Your feedback has been saved.</p>
        ) : (
          <form onSubmit={handleFeedbackSubmit}>
            <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem", flexWrap: "wrap" }}>
              <button type="button" onClick={() => setAccurate(true)} style={{ padding: "0.6rem 1.2rem", background: accurate === true ? "var(--color-success)" : "var(--color-surface)", color: accurate === true ? "white" : "var(--color-text)", border: accurate === true ? "none" : "1px solid var(--color-border)", fontWeight: 500, borderRadius: "var(--radius-md)" }}>Yes</button>
              <button type="button" onClick={() => setAccurate(false)} style={{ padding: "0.6rem 1.2rem", background: accurate === false ? "var(--color-accent)" : "var(--color-surface)", color: accurate === false ? "white" : "var(--color-text)", border: accurate === false ? "none" : "1px solid var(--color-border)", fontWeight: 500, borderRadius: "var(--radius-md)" }}>No</button>
            </div>
            <label style={{ display: "block", marginBottom: "0.35rem", fontWeight: 500, fontSize: "0.9rem" }}>Comment (optional)</label>
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Any additional feedback?" rows={3} style={{ width: "100%", padding: "0.65rem 0.9rem", borderRadius: "var(--radius-md)", border: "1px solid var(--color-border)", marginBottom: "0.75rem", background: "var(--color-bg)", fontFamily: "inherit", resize: "vertical" }} />
            <button type="submit" disabled={accurate === null} style={{ padding: "0.6rem 1.2rem", background: "var(--color-primary)", color: "white", fontWeight: 600, borderRadius: "var(--radius-md)" }}>Submit feedback</button>
          </form>
        )}
      </section>
    </div>
  );
}
