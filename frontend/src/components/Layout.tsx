import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { authService } from "../services/authService";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, refreshProfile, refreshAttempts } = useApp();

  const handleSignOut = () => {
    authService.logout();
    refreshProfile();
    refreshAttempts();
    navigate("/");
  };

  const active = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + "/");

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "var(--color-bg-card)",
          borderBottom: "1px solid var(--color-border)",
          boxShadow: "0 1px 3px var(--color-shadow)",
        }}
      >
        <nav
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            padding: "0.75rem 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <Link to="/dashboard" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.25rem", color: "var(--color-text)", textDecoration: "none" }}>
            SmartTrack
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <Link to="/dashboard" style={{ color: active("/dashboard") && location.pathname === "/dashboard" ? "var(--color-primary)" : "var(--color-text-muted)", textDecoration: "none", fontWeight: 500 }}>Dashboard</Link>
            <Link to="/dashboard/onboarding" style={{ color: location.pathname.includes("onboarding") ? "var(--color-primary)" : "var(--color-text-muted)", textDecoration: "none", fontWeight: 500 }}>Onboarding Quiz</Link>
            <Link to="/dashboard/results" style={{ color: location.pathname.includes("results") ? "var(--color-primary)" : "var(--color-text-muted)", textDecoration: "none", fontWeight: 500 }}>Results</Link>
            <Link to="/dashboard/recommendations" style={{ color: location.pathname.includes("recommendations") ? "var(--color-primary)" : "var(--color-text-muted)", textDecoration: "none", fontWeight: 500 }}>Recommendations</Link>
            {profile?.user && <span style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>{profile.user.name}</span>}
            <button type="button" onClick={handleSignOut} style={{ background: "transparent", color: "var(--color-text-muted)", fontWeight: 500, fontSize: "0.9rem", padding: "0.25rem 0" }}>Sign out</button>
          </div>
        </nav>
      </header>
      <main style={{ flex: 1 }}><Outlet /></main>
    </div>
  );
}
