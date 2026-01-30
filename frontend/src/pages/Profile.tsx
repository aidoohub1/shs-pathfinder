import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useProfile } from "../context/ProfileContext";

export default function Profile() {
  const { profile } = useProfile();
  const proofRef = useRef<HTMLDivElement>(null);
  const user = profile.user;

  const handlePrintProof = () => {
    if (!proofRef.current) return;
    const printContent = proofRef.current.innerHTML;
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      window.print();
      return;
    }
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>SHS Pathfinder – My Profile Proof</title>
          <link rel="preconnect" href="https://fonts.googleapis.com">
          <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Outfit:wght@600;700&display=swap" rel="stylesheet">
          <style>
            * { box-sizing: border-box; }
            body { font-family: 'DM Sans', sans-serif; color: #1f2937; background: #fff; padding: 2rem; max-width: 640px; margin: 0 auto; }
            h1, h2 { font-family: 'Outfit', sans-serif; }
            h1 { font-size: 1.5rem; margin-bottom: 0.25rem; }
            .subtitle { color: #6b7280; font-size: 0.9rem; margin-bottom: 1.5rem; }
            section { margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #e5e7eb; }
            section:last-of-type { border-bottom: none; }
            h2 { font-size: 1rem; margin-bottom: 0.5rem; color: #2563eb; }
            ul { margin: 0; padding-left: 1.25rem; }
            .program { margin-bottom: 0.75rem; }
            .program strong { display: block; }
            .program span { font-size: 0.85rem; color: #6b7280; }
            .badge { display: inline-block; background: #dbeafe; color: #2563eb; padding: 0.2rem 0.5rem; border-radius: 6px; font-size: 0.8rem; font-weight: 600; margin-left: 0.5rem; }
            .date { font-size: 0.8rem; color: #9ca3af; }
          </style>
        </head>
        <body>
          <div id="proof-content">${printContent}</div>
          <script>window.onload = function() { window.print(); window.close(); }</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  if (!user) {
    return (
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <p style={{ color: "var(--color-text-muted)" }}>You are not logged in.</p>
        <Link to="/login" style={{ color: "var(--color-primary)", fontWeight: 600 }}>Log in</Link>
      </div>
    );
  }

  const hasGrades = Object.keys(profile.wassceGrades).filter((k) => profile.wassceGrades[k]).length > 0;
  const hasQuiz = Object.keys(profile.quizAnswers).length > 0;

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "2rem 1.5rem 3rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/dashboard" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>
          ← Back to Dashboard
        </Link>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginTop: "0.5rem" }}>
          My Profile
        </h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
          Your career discovery summary. Use &quot;Get my proof&quot; to print or save as PDF.
        </p>
      </div>

      <div ref={proofRef} className="profile-proof">
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", marginBottom: "0.25rem" }}>
          SHS Pathfinder – Student Profile
        </h1>
        <p className="subtitle" style={{ color: "var(--color-text-muted)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
          Career discovery summary
        </p>

        <section style={{ marginBottom: "1.5rem", paddingBottom: "1rem", borderBottom: "1px solid var(--color-border)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", marginBottom: "0.5rem", color: "var(--color-primary)" }}>
            Student
          </h2>
          <p style={{ margin: 0, fontWeight: 600 }}>{user.name}</p>
          <p style={{ margin: "0.25rem 0 0", color: "var(--color-text-muted)", fontSize: "0.9rem" }}>{user.email}</p>
        </section>

        {hasQuiz && (
          <section style={{ marginBottom: "1.5rem", paddingBottom: "1rem", borderBottom: "1px solid var(--color-border)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", marginBottom: "0.5rem", color: "var(--color-primary)" }}>
              Quiz answers
            </h2>
            <ul style={{ margin: 0, paddingLeft: "1.25rem" }}>
              {Object.entries(profile.quizAnswers).map(([qId, answer]) => (
                <li key={qId} style={{ marginBottom: "0.25rem" }}>
                  Q{qId}: {answer}
                </li>
              ))}
            </ul>
            {profile.quizCompletedAt && (
              <p className="date" style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginTop: "0.5rem" }}>
                Completed {new Date(profile.quizCompletedAt).toLocaleDateString()}
              </p>
            )}
          </section>
        )}

        {hasGrades && (
          <section style={{ marginBottom: "1.5rem", paddingBottom: "1rem", borderBottom: "1px solid var(--color-border)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", marginBottom: "0.5rem", color: "var(--color-primary)" }}>
              WASSCE grades
            </h2>
            <ul style={{ margin: 0, paddingLeft: "1.25rem", listStyle: "none", paddingLeft: 0 }}>
              {Object.entries(profile.wassceGrades)
                .filter(([, grade]) => grade)
                .map(([subject, grade]) => (
                  <li key={subject} style={{ marginBottom: "0.25rem", display: "flex", gap: "0.5rem" }}>
                    <span>{subject}</span>
                    <span style={{ fontWeight: 600, color: "var(--color-primary)" }}>{grade}</span>
                  </li>
                ))}
            </ul>
            {profile.wassceSavedAt && (
              <p className="date" style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginTop: "0.5rem" }}>
                Saved {new Date(profile.wassceSavedAt).toLocaleDateString()}
              </p>
            )}
          </section>
        )}

        {profile.programs.length > 0 && (
          <section>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", marginBottom: "0.5rem", color: "var(--color-primary)" }}>
              Recommended programs
            </h2>
            {profile.programs.map((prog) => (
              <div key={prog.name} className="program" style={{ marginBottom: "0.75rem" }}>
                <strong>
                  {prog.name}
                  <span className="badge" style={{ display: "inline-block", background: "var(--color-primary-light)", color: "var(--color-primary)", padding: "0.2rem 0.5rem", borderRadius: 6, fontSize: "0.8rem", fontWeight: 600, marginLeft: "0.5rem" }}>
                    {prog.match}% match
                  </span>
                </strong>
                <span style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", display: "block" }}>{prog.reason}</span>
              </div>
            ))}
          </section>
        )}

        {!hasQuiz && !hasGrades && profile.programs.length === 0 && (
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
            Complete the Quiz and add WASSCE grades to see your full profile and program recommendations here.
          </p>
        )}
      </div>

      <motion.button
        type="button"
        onClick={handlePrintProof}
        style={{
          marginTop: "1.5rem",
          padding: "0.85rem 1.5rem",
          background: "var(--color-primary)",
          color: "white",
          fontWeight: 600,
          fontSize: "1rem",
          borderRadius: "var(--radius-md)",
        }}
      >
        Get my proof (Print / Save as PDF)
      </motion.button>
    </div>
  );
}
