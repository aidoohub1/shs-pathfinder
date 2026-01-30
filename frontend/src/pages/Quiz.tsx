import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useProfile } from "../context/ProfileContext";

const SAMPLE_QUESTIONS = [
  { id: 1, question: "Do you prefer working with numbers and logic, or with people and ideas?", options: ["Numbers & logic", "People & ideas", "Both equally"] },
  { id: 2, question: "Which subject do you enjoy most in school?", options: ["Mathematics / Science", "Languages / Arts", "Business / Social studies"] },
  { id: 3, question: "Would you rather design something new or analyze existing data?", options: ["Design something new", "Analyze existing data", "A mix of both"] },
  { id: 4, question: "How do you like to solve problems?", options: ["Step-by-step and structured", "Creative and open-ended", "With a team"] },
];

const SAMPLE_PROGRAMS = [
  { name: "Computer Science", match: 92, reason: "Strong in logic and math; quiz suggests design and analysis interest." },
  { name: "Engineering (General)", match: 88, reason: "Good science grades and structured problem-solving." },
  { name: "Business Administration", match: 85, reason: "Balance of quantitative and people-oriented answers." },
  { name: "Economics", match: 82, reason: "Data and social studies alignment." },
  { name: "Medicine (Pre-med)", match: 78, reason: "Strong science profile; consider biology and chemistry focus." },
];

export default function Quiz() {
  const { profile, updateQuizAnswers, setPrograms } = useProfile();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>(profile.quizAnswers ?? {});
  const [done, setDone] = useState(false);
  const questions = SAMPLE_QUESTIONS;
  const q = questions[current];
  const selected = answers[q?.id];

  useEffect(() => {
    if (Object.keys(profile.quizAnswers ?? {}).length > 0) setAnswers(profile.quizAnswers);
  }, [profile.quizAnswers]);

  const choose = (option: string) => setAnswers((a) => ({ ...a, [q.id]: option }));
  const next = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      updateQuizAnswers(answers);
      if (!(profile.programs?.length)) setPrograms(SAMPLE_PROGRAMS);
      setDone(true);
    }
  };
  const prev = () => setCurrent((c) => Math.max(0, c - 1));

  if (done) {
    return (
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "2rem 1.5rem 3rem" }}>
        <Link to="/dashboard" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>← Back to Dashboard</Link>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ marginTop: "2rem", background: "var(--color-success-light)", color: "var(--color-success)", padding: "2rem", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-success)", textAlign: "center" }}>
          <span style={{ fontSize: "3rem" }}>🎉</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", marginTop: "0.5rem" }}>Quiz complete</h2>
          <p style={{ marginTop: "0.5rem", color: "var(--color-text-muted)" }}>Your answers are saved to your profile. Check My Programs and add WASSCE grades, then get your proof from My Profile.</p>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap", marginTop: "1rem" }}>
            <Link to="/dashboard/profile" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "var(--color-primary)", color: "white", borderRadius: "var(--radius-md)", textDecoration: "none", fontWeight: 600 }}>My Profile & proof</Link>
            <Link to="/dashboard" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "var(--color-surface)", color: "var(--color-text)", borderRadius: "var(--radius-md)", textDecoration: "none", fontWeight: 600, border: "1px solid var(--color-border)" }}>Dashboard</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "2rem 1.5rem 3rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/dashboard" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>← Back to Dashboard</Link>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginTop: "0.5rem" }}>Quiz & Personal Questions</h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>Answer to help us match you with programs you will be strong in.</p>
      </div>
      <div style={{ marginBottom: "1rem", fontSize: "0.9rem", color: "var(--color-text-muted)" }}>Question {current + 1} of {questions.length}</div>
      <div style={{ height: 8, background: "var(--color-surface)", borderRadius: 4, overflow: "hidden", marginBottom: "1.5rem" }}>
        <motion.div style={{ height: "100%", background: "var(--color-primary)", borderRadius: 4 }} initial={false} animate={{ width: `${((current + 1) / questions.length) * 100}%` }} transition={{ type: "spring", stiffness: 300, damping: 30 }} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={q.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }}>
          <div style={{ background: "var(--color-bg-card)", borderRadius: "var(--radius-lg)", padding: "1.75rem", boxShadow: "0 4px 20px var(--color-shadow-lg)", border: "1px solid var(--color-border)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "1.25rem" }}>{q.question}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {q.options.map((opt) => (
                <button key={opt} onClick={() => choose(opt)} style={{ padding: "0.85rem 1rem", textAlign: "left", background: selected === opt ? "var(--color-primary-light)" : "var(--color-surface)", color: selected === opt ? "var(--color-primary)" : "var(--color-text)", border: selected === opt ? "2px solid var(--color-primary)" : "1px solid var(--color-border)", fontWeight: 500, borderRadius: "var(--radius-md)" }}>{opt}</button>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1.5rem", gap: "1rem" }}>
        <button onClick={prev} disabled={current === 0} style={{ padding: "0.75rem 1.25rem", background: "var(--color-surface)", color: "var(--color-text)", fontWeight: 600, border: "1px solid var(--color-border)" }}>← Previous</button>
        <button onClick={next} style={{ padding: "0.75rem 1.25rem", background: "var(--color-primary)", color: "white", fontWeight: 600 }}>{current === questions.length - 1 ? "Finish" : "Next →"}</button>
      </div>
    </div>
  );
}
