import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { DEMO_CREDENTIALS } from "../config/data";
import { ROLE_COLORS, ROLE_ACCESS, NAV_ITEMS } from "../config/roles";

export default function Login() {
  const { isLoggedIn, login } = useAuthStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (isLoggedIn) return <Navigate to="/dashboard" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }
    const match = DEMO_CREDENTIALS.find(
      (c) => c.email === email && c.password === password
    );
    if (!match) {
      setError("Invalid credentials. Click a demo account below to fill in.");
      return;
    }
    login({ name: match.name, avatar: match.avatar, email: match.email, role: match.role });
    const access = ROLE_ACCESS[match.role] || [];
    const first = NAV_ITEMS.find((n) => access.includes(n.id));
    navigate(first?.path ?? "/dashboard");
  };

  const fill = (cred) => {
    setEmail(cred.email);
    setPassword(cred.password);
    setError("");
  };

  return (
    <div className="login-page">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="glass-card login-card">
        <div className="login-logo">
          <div className="logo-mark">N</div>
          <div>
            <div className="logo-text">NEKI</div>
            <div className="logo-sub">Admin Portal</div>
          </div>
        </div>

        <div className="login-heading">Welcome back</div>
        <div className="login-sub">Sign in to your account to continue</div>

        <form onSubmit={handleSubmit} style={{ marginTop: 28 }}>
          <div className="form-group" style={{ marginBottom: 16 }}>
            <label className="form-label">Email Address</label>
            <input
              className="form-input"
              type="email"
              placeholder="aria@nexus.io"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 24 }}>
            <label className="form-label">Password</label>
            <div style={{ position: "relative" }}>
              <input
                className="form-input"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                style={{ width: "100%", paddingRight: 44 }}
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword((v) => !v)}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div style={{ fontSize: 13, color: "#f87171", marginBottom: 16 }}>{error}</div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "12px 16px" }}>
            Sign In
          </button>
        </form>

        <div className="login-divider"><span>Demo Accounts — click to fill</span></div>

        <div className="login-creds">
          {DEMO_CREDENTIALS.map((c) => {
            const rc = ROLE_COLORS[c.role];
            return (
              <div key={c.role} className="login-cred-row" onClick={() => fill(c)}>
                <div
                  className="table-avatar"
                  style={{ background: `linear-gradient(135deg,${rc.from},${rc.to})`, flexShrink: 0 }}
                >
                  {c.avatar}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.email}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 1 }}>{c.password}</div>
                </div>
                <span className="badge" style={{ background: `${rc.from}18`, color: rc.label, borderColor: `${rc.from}30`, flexShrink: 0 }}>
                  {c.role}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
