import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { IconMask } from "../components/Icons";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await login({ email, password });
      navigate(location.state?.from || "/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-visual">
        <div className="auth-visual-board" />
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, position: "relative" }}>
          <span className="brand-mark"><IconMask size={18} color="#D6F14C" /></span>
          <span className="brand-name" style={{ color: "#fff" }}>
            CampusConnect
            <small style={{ color: "rgba(255,255,255,0.55)" }}>say it anonymously</small>
          </span>
        </Link>
        <p className="auth-visual-quote" style={{ position: "relative" }}>
          "Every rumor, confession, and 2am question deserves a place — and a mask to wear while it's said."
        </p>
        <span className="eyebrow" style={{ color: "rgba(255,255,255,0.5)", position: "relative" }}>
          Est. for the whole campus, not just the loud ones
        </span>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <h1>Welcome back</h1>
          <p>Log in to post, react, and pick up your notifications.</p>
          {error && <div className="auth-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Campus email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@university.edu" />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
              {submitting ? "Logging in…" : "Log in"}
            </button>
          </form>
          <div className="auth-switch">
            New here? <Link to="/register">Create an account</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
