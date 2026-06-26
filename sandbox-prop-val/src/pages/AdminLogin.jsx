import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const { signIn, loading, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await signIn(email, password);
    if (ok) {
      const redirectTo = location.state?.from?.pathname || "/admin";
      navigate(redirectTo, { replace: true });
    }
  }

  return (
    <div className="pv-login-screen">
      <form className="pv-card pv-login-card" onSubmit={handleSubmit}>
        <h1>Admin sign in</h1>
        <p className="pv-login-card__sub">Duval Property Value Review — case management</p>

        {error && <div className="pv-alert pv-alert--error">{error}</div>}

        <div className="pv-field">
          <label className="pv-label" htmlFor="admin-email">
            Email
          </label>
          <input
            id="admin-email"
            type="email"
            className="pv-input"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="pv-field">
          <label className="pv-label" htmlFor="admin-password">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            className="pv-input"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="pv-btn pv-btn--primary pv-btn--block" disabled={loading} style={{ marginTop: 8 }}>
          {loading && <span className="pv-spinner" />}
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
