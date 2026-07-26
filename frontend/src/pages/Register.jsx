import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { IconMask } from "../components/Icons";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await register({ username, email, password });
      navigate("/", { replace: true });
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
          "Pick a username for the record — then post under it, or don't. The mask is yours either way."
        </p>
        <span className="eyebrow" style={{ color: "rgba(255,255,255,0.5)", position: "relative" }}>
          One account, every voice you choose to use
        </span>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <h1>Create your account</h1>
          <p>Takes about a minute. No .edu required.</p>
          {error && <div className="auth-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input id="username" required value={username} onChange={(e) => setUsername(e.target.value)} placeholder="riverside_raccoon" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@university.edu" />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" />
            </div>
            <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
              {submitting ? "Creating account…" : "Create account"}
            </button>
          </form>
          <div className="auth-switch">
            Already have an account? <Link to="/login">Log in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
