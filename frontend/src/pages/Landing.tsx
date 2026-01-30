import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      <header style={{ maxWidth: 900, margin: "0 auto", padding: "1.5rem 1.5rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.5rem", color: "var(--color-text)" }}>SmartTrack</span>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link to="/login" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontWeight: 500, padding: "0.5rem 0" }}>Log in</Link>
          <Link to="/register" style={{ background: "var(--color-primary)", color: "white", padding: "0.5rem 1.25rem", borderRadius: "var(--radius-md)", textDecoration: "none", fontWeight: 600 }}>Sign up</Link>
        </div>
      </header>
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "3rem 1.5rem 4rem", textAlign: "center" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 2.75rem)", fontWeight: 800, color: "var(--color-text)", marginBottom: "1rem", lineHeight: 1.2 }}>
          Assessment-based learning for SHS students
        </h1>
        <p style={{ fontSize: "1.15rem", color: "var(--color-text-muted)", maxWidth: 560, margin: "0 auto 1.5rem", lineHeight: 1.6 }}>
          SmartTrack quizzes you on subjects and preferences, then uses your performance and traits to recommend university programs. Anonymized feedback helps us improve.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/register" style={{ background: "var(--color-primary)", color: "white", padding: "0.85rem 1.75rem", borderRadius: "var(--radius-md)", textDecoration: "none", fontWeight: 600, fontSize: "1.05rem" }}>Get started</Link>
          <Link to="/login" style={{ background: "var(--color-surface)", color: "var(--color-text)", padding: "0.85rem 1.75rem", borderRadius: "var(--radius-md)", textDecoration: "none", fontWeight: 600, fontSize: "1.05rem", border: "1px solid var(--color-border)" }}>Log in</Link>
        </div>
        <div style={{ marginTop: "3rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem", maxWidth: 700, marginLeft: "auto", marginRight: "auto" }}>
          {["Subject quiz", "Psychometric", "Feature summary", "Recommendations"].map((title, i) => (
            <div key={title} style={{ background: "var(--color-bg-card)", padding: "1.25rem", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-border)", boxShadow: "0 2px 8px var(--color-shadow)", textAlign: "left" }}>
              <div style={{ fontWeight: 700, color: "var(--color-text)", marginBottom: "0.5rem" }}>{title}</div>
              <div style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>
                {title === "Subject quiz" && "MCQ by topic: Math, English, Science, Logic"}
                {title === "Psychometric" && "Likert 1-5 traits: curiosity, social, risk, etc."}
                {title === "Feature summary" && "Topic scores, trait scores, preferences"}
                {title === "Recommendations" && "Top 3 programs and feedback loop"}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
