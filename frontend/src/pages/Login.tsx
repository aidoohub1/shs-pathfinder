import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { authService } from "../services/authService";
import { useApp } from "../context/AppContext";

export default function Login() {
  const navigate = useNavigate();
  const { refreshProfile, refreshAttempts } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Email is required.");
      return;
    }
    if (!password) {
      setError("Password is required.");
      return;
    }
    setLoading(true);
    const result = authService.login(email.trim(), password);
    if ("error" in result) {
      setError(result.error);
      setLoading(false);
      return;
    }
    refreshProfile();
    refreshAttempts();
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
          maxWidth: 400,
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
            Log in
          </h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
            Use your SmartTrack account.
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
          <label style={{ display: "block", marginBottom: "0.35rem", fontWeight: 500, fontSize: "0.9rem" }}>Password</label>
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
              marginBottom: "1.25rem",
              background: "var(--color-bg)",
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
            {loading ? "Logging in…" : "Log in"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "1.25rem", color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
          No account? <Link to="/register" style={{ color: "var(--color-primary)", fontWeight: 600 }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
}
