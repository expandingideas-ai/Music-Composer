import { useState } from "react";
import { Music } from "lucide-react";
import { loginUser, registerUser } from "../api.js";

export default function LandingAuth({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [redirecting, setRedirecting] = useState(false);
  const [redirectProgress, setRedirectProgress] = useState(0);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = mode === "register"
        ? await registerUser(form)
        : await loginUser({ email: form.email, password: form.password });

      setRedirecting(true);
      let progress = 0;
      const interval = setInterval(() => {
        progress += 4;
        if (progress >= 100) {
          clearInterval(interval);
          onAuth(response);
        } else {
          setRedirectProgress(progress);
        }
      }, 50); // ~1.25s animation time
    } catch (err) {
      setError(err.message || "Authentication failed.");
      setBusy(false);
    }
  }

  if (redirecting) {
    let subtitle = "Setting up secure workspace...";
    if (redirectProgress > 70) {
      subtitle = "Preparing digital workstation...";
    } else if (redirectProgress > 35) {
      subtitle = "Loading creative history...";
    }

    return (
      <main className="landing-shell redirecting-loader">
        <div className="loader-container">
          <div className="brand-lockup loader-brand">
            <div className="brand-mark"><Music size={32} className="spinning-loader" /></div>
            <h2>Maestro Studio</h2>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${redirectProgress}%` }} />
          </div>
          <div className="loader-status">
            <strong>{redirectProgress}%</strong>
            <span>{subtitle}</span>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="landing-shell">
      <section className="landing-hero">
        <div className="brand-lockup landing-brand">
          <div className="brand-mark"><Music size={24} /></div>
          <div>
            <h1>Maestro Studio</h1>
            <p>AI composition workstation</p>
          </div>
        </div>
        <div className="landing-copy">
          <h2>Compose, arrange, and save every session.</h2>
          <p>Workspaces, projects, melodies, chords, lyrics, and exports stay mapped together for a clean studio workflow.</p>
        </div>
        <div className="landing-console" aria-hidden="true">
          <div className="console-head">
            <span>Workspace</span>
            <span>Project</span>
            <span>Draft</span>
          </div>
          <div className="console-lanes">
            {Array.from({ length: 5 }).map((_, index) => (
              <i key={index} />
            ))}
          </div>
        </div>
        <div className="landing-grid" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, index) => <span key={index} />)}
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-header">
          <strong>{mode === "register" ? "Create account" : "Welcome back"}</strong>
          <span>{mode === "register" ? "Start a mapped studio workspace." : "Open your saved music workspace."}</span>
        </div>
        <div className="auth-tabs">
          <button className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Login</button>
          <button className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>Register</button>
        </div>
        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <label>Name
              <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
            </label>
          )}
          <label>Email
            <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </label>
          <label>Password
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required minLength={6} />
          </label>
          {error && <div className="message error">{error}</div>}
          <button className="primary-button" disabled={busy}>
            {busy ? (
              <span className="button-progress-bar" aria-label="Loading">
                <span className="button-progress-fill" />
              </span>
            ) : mode === "register" ? (
              "Create Account"
            ) : (
              "Login"
            )}
          </button>
        </form>
      </section>
    </main>
  );
}
