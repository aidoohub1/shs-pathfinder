import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const { profile, attempts } = useApp();

  if (!profile) {
    return (
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <p style={{ color: "var(--color-text-muted)" }}>Loading profile…</p>
      </div>
    );
  }

  const { user, featureSummary, attemptIds } = profile;
  const onboardingDone = !!featureSummary;

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem 3rem" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginBottom: "0.5rem" }}>Dashboard</h1>
      <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>Your profile and progress.</p>

      <div style={{ background: "var(--color-bg-card)", borderRadius: "var(--radius-lg)", padding: "1.25rem", marginBottom: "1.5rem", border: "1px solid var(--color-border)", boxShadow: "0 2px 8px var(--color-shadow)" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: "0.75rem" }}>Profile</h2>
        <p style={{ margin: "0.25rem 0", fontSize: "0.95rem" }}><strong>Name:</strong> {user.name}</p>
        <p style={{ margin: "0.25rem 0", fontSize: "0.95rem" }}><strong>Email:</strong> {user.email}</p>
        <p style={{ margin: "0.25rem 0", fontSize: "0.95rem" }}><strong>School:</strong> {user.school}</p>
        <p style={{ margin: "0.25rem 0", fontSize: "0.95rem" }}><strong>Track:</strong> {user.track}</p>
      </div>

      <div style={{ background: "var(--color-bg-card)", borderRadius: "var(--radius-lg)", padding: "1.25rem", marginBottom: "1.5rem", border: "1px solid var(--color-border)", boxShadow: "0 2px 8px var(--color-shadow)" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: "0.75rem" }}>Onboarding</h2>
        {onboardingDone ? (
          <p style={{ margin: "0 0 0.75rem", color: "var(--color-success)", fontWeight: 500 }}>Onboarding complete. View your results and recommendations.</p>
        ) : (
          <p style={{ margin: "0 0 0.75rem", color: "var(--color-text-muted)" }}>Complete the onboarding quiz to get program recommendations.</p>
        )}
        <Link to="/dashboard/onboarding" style={{ display: "inline-block", padding: "0.6rem 1.2rem", background: onboardingDone ? "var(--color-surface)" : "var(--color-primary)", color: onboardingDone ? "var(--color-text)" : "white", borderRadius: "var(--radius-md)", textDecoration: "none", fontWeight: 600, fontSize: "0.95rem", border: onboardingDone ? "1px solid var(--color-border)" : "none" }}>
          {onboardingDone ? "Retake quiz" : "Start onboarding quiz"}
        </Link>
      </div>

      <div style={{ background: "var(--color-bg-card)", borderRadius: "var(--radius-lg)", padding: "1.25rem", marginBottom: "1.5rem", border: "1px solid var(--color-border)", boxShadow: "0 2px 8px var(--color-shadow)" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: "0.75rem" }}>Attempt history</h2>
        {attemptIds.length === 0 ? (
          <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem" }}>No quiz attempts yet.</p>
        ) : (
          <ul style={{ margin: 0, paddingLeft: "1.25rem" }}>
            {attemptIds.slice(0, 10).map((id) => (
              <li key={id} style={{ marginBottom: "0.35rem" }}>
                <Link to={`/dashboard/results?attempt=${id}`} style={{ color: "var(--color-primary)", textDecoration: "none", fontSize: "0.95rem" }}>Attempt {id.slice(0, 12)}…</Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {onboardingDone && (
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Link to="/dashboard/results" style={{ padding: "0.6rem 1.2rem", background: "var(--color-primary)", color: "white", borderRadius: "var(--radius-md)", textDecoration: "none", fontWeight: 600, fontSize: "0.95rem" }}>View results</Link>
          <Link to="/dashboard/recommendations" style={{ padding: "0.6rem 1.2rem", background: "var(--color-surface)", color: "var(--color-text)", borderRadius: "var(--radius-md)", textDecoration: "none", fontWeight: 600, fontSize: "0.95rem", border: "1px solid var(--color-border)" }}>View recommendations</Link>
        </div>
      )}
    </div>
  );
}
