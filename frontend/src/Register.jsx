import { useState } from "react";

export default function Register({ onRegisterSuccess, onSwitchToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:8080/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        setError((await res.text()) || "Registration failed");
        return;
      }

      const data = await res.json();
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username || username);
      onRegisterSuccess(data.token, data.username || username);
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

        <h1 style={s.title}>Create account</h1>
        <p style={s.subtitle}>
          Start coding and chatting live in seconds
        </p>

        <form onSubmit={handleRegister} style={s.form}>
          <input
            className="cs-input"
            style={s.input}
            type="text"
            placeholder="Choose Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            className="cs-input"
            style={s.input}
            type="password"
            placeholder="Choose Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="cs-btn-neon" style={s.btn}>
            Create Account →
          </button>
        </form>

        {error && <p style={s.error}>{error}</p>}

        <p style={s.footer}>
          Already have an account?{" "}
          <span style={s.link} onClick={onSwitchToLogin}>
            Sign in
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