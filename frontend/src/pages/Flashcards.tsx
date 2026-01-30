import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const SAMPLE_CARDS = [
  { front: "What is Computer Science?", back: "The study of computers and computational systems, including software and hardware." },
  { front: "What does WASSCE stand for?", back: "West African Senior School Certificate Examination." },
  { front: "What is a career path?", back: "A series of jobs and roles that lead toward your long-term goals." },
  { front: "What is Engineering?", back: "Applying science and math to design and build structures, machines, and systems." },
];

export default function Flashcards() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const cards = SAMPLE_CARDS;
  const current = cards[index];

  const next = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % cards.length);
  };
  const prev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + cards.length) % cards.length);
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: "2rem 1.5rem 3rem" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/dashboard" style={{ color: "var(--color-text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>← Back to Dashboard</Link>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginTop: "0.5rem" }}>Flashcards</h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>Tap the card to flip. Use arrows to move.</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
        <span style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>Card {index + 1} of {cards.length}</span>
        <div style={{ flex: 1, height: 8, background: "var(--color-surface)", borderRadius: 4, overflow: "hidden" }}>
          <motion.div style={{ height: "100%", background: "var(--color-primary)", borderRadius: 4 }} initial={false} animate={{ width: `${((index + 1) / cards.length) * 100}%` }} transition={{ type: "spring", stiffness: 300, damping: 30 }} />
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={index} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} onClick={() => setFlipped((f) => !f)} style={{ perspective: 1000, cursor: "pointer", minHeight: 220 }}>
          <motion.div
            style={{
              background: "var(--color-bg-card)",
              borderRadius: "var(--radius-lg)",
              padding: "2rem",
              boxShadow: "0 4px 20px var(--color-shadow-lg)",
              border: "1px solid var(--color-border)",
              minHeight: 200,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transformStyle: "preserve-3d",
            }}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
          >
            <div style={{ backfaceVisibility: "hidden", transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)", textAlign: "center", width: "100%" }}>
              <p style={{ fontSize: "1.15rem", fontWeight: 600, color: "var(--color-text)" }}>{current.front}</p>
              <p style={{ marginTop: "0.75rem", color: "var(--color-text-muted)", fontSize: "0.9rem" }}>Tap to reveal answer</p>
            </div>
            <div style={{ position: "absolute", backfaceVisibility: "hidden", transform: "rotateY(180deg)", textAlign: "center", width: "calc(100% - 4rem)", padding: "0 1rem" }}>
              <p style={{ fontSize: "1.05rem", color: "var(--color-text)", lineHeight: 1.6 }}>{current.back}</p>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "2rem" }}>
        <button onClick={prev} style={{ padding: "0.75rem 1.25rem", background: "var(--color-surface)", color: "var(--color-text)", fontWeight: 600, border: "1px solid var(--color-border)" }}>← Previous</button>
        <button onClick={next} style={{ padding: "0.75rem 1.25rem", background: "var(--color-primary)", color: "white", fontWeight: 600 }}>Next →</button>
      </div>
    </div>
  );
}
