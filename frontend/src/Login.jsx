import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

export default function Login({ onLoginSuccess, onSwitchToRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:8080/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (res.status === 429) {
        setError("Too many attempts. Please wait a minute and try again.");
        return;
      }

      if (!res.ok) {
        setError((await res.text()) || "Invalid username or password");
        return;
      }

      const data = await res.json();
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username || username);
      onLoginSuccess(data.token, data.username || username);
    } catch {
      setError("Could not connect to backend server");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setError("");
    try {
      const res = await fetch("http://localhost:8080/api/oauth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: credentialResponse.credential }),
      });

      if (res.status === 429) {
        setError("Too many attempts. Please wait a minute and try again.");
        return;
      }

      if (!res.ok) {
        setError((await res.text()) || "Google login failed");
        return;
      }

      const data = await res.json();
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);
      onLoginSuccess(data.token, data.username);
    } catch {
      setError("Could not connect to backend server");
    }
  };

  return (
    <div style={s.page}>
      <div className="cs-glass cs-card-3d" style={s.card}>
        <div style={s.brandRow}>
          <span className="cs-live-dot" />
          <span className="cs-gradient-text" style={s.brand}>
            CODESYNC
          </span>
        </div>

        <h1 style={s.title}>Sign in</h1>
        <p style={s.subtitle}>Enter your collaborative coding space</p>

        <form onSubmit={handleLogin} style={s.form}>
          <input
            className="cs-input"
            style={s.input}
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            className="cs-input"
            style={s.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="cs-btn-neon" style={s.btn}>
            Launch Workspace →
          </button>
        </form>

        <div style={s.dividerRow}>
          <span style={s.dividerLine} />
          <span style={s.dividerText}>OR</span>
          <span style={s.dividerLine} />
        </div>

        <div style={s.googleWrap}>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError("Google login failed")}
            theme="filled_black"
            shape="pill"
          />
        </div>

        {error && <p style={s.error}>{error}</p>}

        <p style={s.footer}>
          New to CodeSync?{" "}
          <span className="link" style={s.link} onClick={onSwitchToRegister}>
            Create account
          </span>
        </p>
      </div>
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    padding: "36px 32px",
    borderRadius: 24,
    textAlign: "center",
  },
  brandRow: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  brand: {
    fontWeight: 800,
    fontSize: 13,
    letterSpacing: "0.22em",
  },
  title: {
    margin: "0 0 6px",
    fontSize: 30,
    fontWeight: 700,
    letterSpacing: "-0.02em",
  },
  subtitle: {
    margin: "0 0 26px",
    fontSize: 14,
    color: "#94a3b8",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  input: {
    padding: "13px 16px",
    borderRadius: 12,
    fontSize: 14,
  },
  btn: {
    padding: "13px 18px",
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 600,
    marginTop: 4,
  },
  dividerRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    margin: "18px 0 14px",
  },
  dividerLine: {
    flex: 1,
    height: 1,
    background: "rgba(148, 163, 184, 0.25)",
  },
  dividerText: {
    fontSize: 11,
    color: "#64748b",
    letterSpacing: "0.1em",
    fontWeight: 600,
  },
  googleWrap: {
    display: "flex",
    justifyContent: "center",
  },
  error: {
    color: "#f87171",
    fontSize: 13,
    marginTop: 14,
  },
  footer: {
    fontSize: 13,
    color: "#94a3b8",
    marginTop: 22,
    marginBottom: 0,
  },
  link: {
    color: "#a78bfa",
    cursor: "pointer",
    fontWeight: 600,
  },
};