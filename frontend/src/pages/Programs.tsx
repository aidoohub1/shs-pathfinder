import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Card from "../components/Card";
import { useProfile } from "../context/ProfileContext";

const SAMPLE_PROGRAMS = [
  { name: "Computer Science", match: 92, reason: "Strong in logic and math; quiz suggests design and analysis interest." },
  { name: "Engineering (General)", match: 88, reason: "Good science grades and structured problem-solving." },
  { name: "Business Administration", match: 85, reason: "Balance of quantitative and people-oriented answers." },
  { name: "Economics", match: 82, reason: "Data and social studies alignment." },
  { name: "Medicine (Pre-med)", match: 78, reason: "Strong science profile; consider biology and chemistry focus." },
];

export default function Programs() {
  const { profile } = useProfile();
  const programs = profile.programs?.length ? profile.programs : SAMPLE_PROGRAMS;

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem 3rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/dashboard" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>
          ← Back to Dashboard
        </Link>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginTop: "0.5rem" }}>
          My Program Recommendations
        </h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
          Programs you are likely strong in, based on your academic performance and quiz answers. Add WASSCE grades for better matches.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {programs.map((prog, i) => (
          <motion.div
            key={prog.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Card hover={false}>
              <div style={{ padding: "1.25rem 1.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", margin: 0 }}>{prog.name}</h2>
                  <span
                    style={{
                      background: "var(--color-primary-light)",
                      color: "var(--color-primary)",
                      padding: "0.35rem 0.75rem",
                      borderRadius: "var(--radius-sm)",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                    }}
                  >
                    {prog.match}% match
                  </span>
                </div>
                <p style={{ marginTop: "0.5rem", color: "var(--color-text-muted)", fontSize: "0.9rem", lineHeight: 1.5 }}>
                  {prog.reason}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
