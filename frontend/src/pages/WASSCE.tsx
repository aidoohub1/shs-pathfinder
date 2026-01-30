import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useProfile } from "../context/ProfileContext";

const SUBJECTS = [
  "English Language",
  "Mathematics",
  "Integrated Science",
  "Social Studies",
  "Core ICT",
  "Elective Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Economics",
  "Geography",
  "Government",
  "Literature in English",
  "French",
  "Financial Accounting",
];

const GRADES = ["A1", "B2", "B3", "C4", "C5", "C6", "D7", "E8", "F9"];

export default function WASSCE() {
  const { profile, updateWassceGrades } = useProfile();
  const [grades, setGrades] = useState<Record<string, string>>(profile.wassceGrades ?? {});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (Object.keys(profile.wassceGrades ?? {}).length > 0) setGrades(profile.wassceGrades);
  }, [profile.wassceGrades]);

  const setGrade = (subject: string, grade: string) => {
    setGrades((g) => ({ ...g, [subject]: grade }));
    setSaved(false);
  };

  const handleSave = () => {
    updateWassceGrades(grades);
    setSaved(true);
  };

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "2rem 1.5rem 3rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/dashboard" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>
          ← Back to Dashboard
        </Link>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginTop: "0.5rem" }}>
          WASSCE & Academic Performance
        </h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
          Enter your grades so we can combine them with your quiz answers and recommend programs you are strong in.
        </p>
      </div>

      {saved && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            marginBottom: "1.5rem",
            padding: "0.75rem 1rem",
            background: "var(--color-success-light)",
            color: "var(--color-success)",
            borderRadius: "var(--radius-md)",
            fontWeight: 500,
          }}
        >
          Saved. Your profile will be used for program recommendations.
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          background: "var(--color-bg-card)",
          borderRadius: "var(--radius-lg)",
          padding: "1.5rem",
          boxShadow: "0 4px 20px var(--color-shadow-lg)",
          border: "1px solid var(--color-border)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {SUBJECTS.map((subject) => (
            <div
              key={subject}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto",
                alignItems: "center",
                gap: "1rem",
                paddingBottom: "1rem",
                borderBottom: "1px solid var(--color-border)",
              }}
            >
              <span style={{ fontWeight: 500, color: "var(--color-text)" }}>{subject}</span>
              <select
                value={grades[subject] ?? ""}
                onChange={(e) => setGrade(subject, e.target.value)}
                style={{
                  padding: "0.5rem 0.75rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--color-border)",
                  background: "var(--color-bg)",
                  minWidth: 72,
                }}
              >
                <option value="">–</option>
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        <button
          onClick={handleSave}
          style={{
            marginTop: "1.25rem",
            width: "100%",
            padding: "0.85rem",
            background: "var(--color-primary)",
            color: "white",
            fontWeight: 600,
            fontSize: "1rem",
          }}
        >
          Save grades
        </button>
      </motion.div>
    </div>
  );
}
