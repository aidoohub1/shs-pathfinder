import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { authService } from "../services/authService";
import type { Track } from "../types";

const TRACKS: Track[] = ["Science", "Arts", "Business", "General"];

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [school, setSchool] = useState("");
  const [track, setTrack] = useState<Track>("General");
  const [wassceInput, setWassceInput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }
    if (!email.trim()) {
      setError("Email is required.");
      return;
    }
    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (!school.trim()) {
      setError("School is required.");
      return;
    }

    setLoading(true);
    let wassceGrades: Record<string, string> | undefined;
    if (wassceInput.trim()) {
      try {
        wassceGrades = JSON.parse(wassceInput) as Record<string, string>;
      } catch {
        setError("WASSCE grades must be valid JSON, e.g. {\"Math\":\"A1\",\"English\":\"B2\"}");
        setLoading(false);
        return;
      }
    }

    const result = authService.register({
      email: email.trim(),
      password,
      name: name.trim(),
      school: school.trim(),
      track,
      wassceGrades,
    });

    if ("error" in result) {
      setError(result.error);
      setLoading(false);
      return;
    }
    setLoading(false);
    navigate("/dashboard", { replace: true });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1rem",
        background: "var(--color-surface)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "var(--color-bg-card)",
          borderRadius: "var(--radius-xl)",
          padding: "2rem",
          boxShadow: "0 8px 32px var(--color-shadow-lg)",
          border: "1px solid var(--color-border)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.5rem" }}>SmartTrack</span>
          </Link>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", marginTop: "1rem", marginBottom: "0.25rem" }}>
            Create your account
          </h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
            We will build your profile from the onboarding quiz.
          </p>
        </div>

        {error && (
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.75rem",
              background: "var(--color-accent-light)",
              color: "var(--color-accent)",
              borderRadius: "var(--radius-md)",
              fontSize: "0.9rem",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label style={{ display: "block", marginBottom: "0.35rem", fontWeight: 500, fontSize: "0.9rem" }}>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            style={{
              width: "100%",
              padding: "0.65rem 0.9rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--color-border)",
              marginBottom: "1rem",
              background: "var(--color-bg)",
            }}
          />
          <label style={{ display: "block", marginBottom: "0.35rem", fontWeight: 500, fontSize: "0.9rem" }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{
              width: "100%",
              padding: "0.65rem 0.9rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--color-border)",
              marginBottom: "1rem",
              background: "var(--color-bg)",
            }}
          />
          <label style={{ display: "block", marginBottom: "0.35rem", fontWeight: 500, fontSize: "0.9rem" }}>Password (min 6)</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{
              width: "100%",
              padding: "0.65rem 0.9rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--color-border)",
              marginBottom: "1rem",
              background: "var(--color-bg)",
            }}
          />
          <label style={{ display: "block", marginBottom: "0.35rem", fontWeight: 500, fontSize: "0.9rem" }}>School</label>
          <input
            type="text"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            placeholder="Your school name"
            style={{
              width: "100%",
              padding: "0.65rem 0.9rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--color-border)",
              marginBottom: "1rem",
              background: "var(--color-bg)",
            }}
          />
          <label style={{ display: "block", marginBottom: "0.35rem", fontWeight: 500, fontSize: "0.9rem" }}>Track</label>
          <select
            value={track}
            onChange={(e) => setTrack(e.target.value as Track)}
            style={{
              width: "100%",
              padding: "0.65rem 0.9rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--color-border)",
              marginBottom: "1rem",
              background: "var(--color-bg)",
            }}
          >
            {TRACKS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <label style={{ display: "block", marginBottom: "0.35rem", fontWeight: 500, fontSize: "0.9rem" }}>
            WASSCE grades (optional JSON)
          </label>
          <input
            type="text"
            value={wassceInput}
            onChange={(e) => setWassceInput(e.target.value)}
            placeholder='{"Mathematics":"A1","English":"B2"}'
            style={{
              width: "100%",
              padding: "0.65rem 0.9rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--color-border)",
              marginBottom: "1.25rem",
              background: "var(--color-bg)",
              fontSize: "0.85rem",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.8rem",
              background: "var(--color-primary)",
              color: "white",
              fontWeight: 600,
              fontSize: "1rem",
              borderRadius: "var(--radius-md)",
            }}
          >
            {loading ? "Creating…" : "Sign up"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "1.25rem", color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
          Already have an account? <Link to="/login" style={{ color: "var(--color-primary)", fontWeight: 600 }}>Log in</Link>
        </p>
      </div>
    </div>
  );
}
