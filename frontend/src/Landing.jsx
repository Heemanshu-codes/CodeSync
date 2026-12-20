import React from "react";

export default function Landing({ onGoToLogin, onGoToRegister }) {
  // Replace with your actual details
  const DEVELOPER_NAME = "Your Name";
  const DEVELOPER_PHONE = "+91 XXXXX XXXXX";

  return (
    <div style={s.page}>
      {/* Floating Glass Navbar */}
      <header className="cs-glass" style={s.nav}>
        <div style={s.brandRow}>
          <span className="cs-live-dot" />
          <span className="cs-gradient-text" style={s.brand}>
            CODESYNC
          </span>
        </div>

        <div style={s.navActions}>
          <button onClick={onGoToLogin} className="cs-btn-ghost" style={s.pillBtn}>
            Login
          </button>
          <button onClick={onGoToRegister} className="cs-btn-neon" style={s.pillBtn}>
            Get Started →
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={s.container}>
        {/* Hero */}
        <section style={s.hero}>
          <div style={s.pillBadge}>
            <span className="cs-live-dot" />
            <span>REAL-TIME COLLABORATIVE CODE EDITOR</span>
          </div>

          <h1 style={s.headline}>
            Build &amp; sync code{" "}
            <span className="cs-gradient-text">together live</span>
          </h1>

          <p style={s.subtext}>
            Shared coding rooms powered by React, Spring Boot, and WebSockets.
            Write code in real time, communicate with built-in team chat, and
            keep every session secured with JWT authentication.
          </p>

          <div style={s.heroButtons}>
            <button onClick={onGoToLogin} className="cs-btn-neon" style={s.ctaPrimary}>
              Sign In to Workspace →
            </button>
            <button onClick={onGoToRegister} className="cs-btn-ghost" style={s.ctaSecondary}>
              Create Free Account
            </button>
          </div>
        </section>

        {/* Core Features Grid */}
        <section style={s.section}>
          <div style={s.sectionLabel}>PLATFORM HIGHLIGHTS</div>
          <div style={s.grid}>
            <div className="cs-glass cs-card-3d" style={s.featureCard}>
              <div style={{ ...s.iconBox, color: "#22d3ee" }}>{"</>"}</div>
              <h3 style={s.cardTitle}>Real-Time Sync</h3>
              <p style={s.cardDesc}>
                Multiple developers code together inside shared rooms with
                instant WebSocket updates and ordered message handling for
                concurrent edits.
              </p>
            </div>

            <div className="cs-glass cs-card-3d" style={s.featureCard}>
              <div style={{ ...s.iconBox, color: "#a78bfa" }}>JWT</div>
              <h3 style={s.cardTitle}>Auth &amp; Access Control</h3>
              <p style={s.cardDesc}>
                Secured with JWT authentication and role-based access control
                (owner, editor, viewer) to manage who can edit each room.
              </p>
            </div>

            <div className="cs-glass cs-card-3d" style={s.featureCard}>
              <div style={{ ...s.iconBox, color: "#60a5fa" }}>API</div>
              <h3 style={s.cardTitle}>REST &amp; Live Chat</h3>
              <p style={s.cardDesc}>
                Clean Spring Boot REST APIs for room creation, invites, and
                saved code versions, paired with real-time room chat.
              </p>
            </div>
          </div>
        </section>

        {/* Backend & Server Overview */}
        <section className="cs-glass" style={s.serverCard}>
          <div style={s.serverHeader}>
            <div>
              <div style={s.sectionLabel}>SERVER &amp; BACKEND</div>
              <h2 style={s.serverTitle}>Engineered for reliability</h2>
            </div>
            <div style={s.statusPill}>
              <span className="cs-live-dot" />
              <span>Backend: localhost:8080</span>
            </div>
          </div>

          <div style={s.statsGrid}>
            <div style={s.statItem}>
              <span style={s.statValue}>Spring Boot</span>
              <span style={s.statLabel}>REST &amp; WebSocket Server</span>
            </div>
            <div style={s.statItem}>
              <span style={s.statValue}>WebSocket</span>
              <span style={s.statLabel}>Ordered Concurrent Updates</span>
            </div>
            <div style={s.statItem}>
              <span style={s.statValue}>PostgreSQL</span>
              <span style={s.statLabel}>Persistent Room &amp; Version Data</span>
            </div>
            <div style={s.statItem}>
              <span style={s.statValue}>JWT Filter</span>
              <span style={s.statLabel}>Protected Endpoints &amp; Sockets</span>
            </div>
          </div>
        </section>

        {/* Developer / Contact Footer */}
        <footer className="cs-glass" style={s.footer}>
          <div>
            <div style={s.sectionLabel}>DEVELOPER CONTACT</div>
            <div style={s.contactRow}>
              <span>
                Built by <b style={{ color: "#f8fafc" }}>{DEVELOPER_NAME}</b>
              </span>
              <span style={s.divider}>|</span>
              <span>
                Phone: <b style={{ color: "#22d3ee" }}>{DEVELOPER_PHONE}</b>
              </span>
            </div>
          </div>

          <button onClick={onGoToLogin} className="cs-btn-ghost" style={s.pillBtn}>
            Launch App →
          </button>
        </footer>
      </main>
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    padding: "20px 20px 60px",
  },
  nav: {
    maxWidth: 1100,
    margin: "0 auto 48px",
    padding: "14px 24px",
    borderRadius: 999,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  brandRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  brand: {
    fontWeight: 800,
    fontSize: 14,
    letterSpacing: "0.2em",
  },
  navActions: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  pillBtn: {
    padding: "8px 18px",
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
  },
  container: {
    maxWidth: 1060,
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: 44,
  },
  hero: {
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px 0 8px",
  },
  pillBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 14px",
    borderRadius: 999,
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.14em",
    color: "#c4b5fd",
    background: "rgba(139, 92, 246, 0.14)",
    border: "1px solid rgba(167, 139, 250, 0.3)",
    marginBottom: 22,
  },
  headline: {
    fontSize: "clamp(36px, 6vw, 62px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    lineHeight: 1.08,
    margin: "0 0 18px",
    maxWidth: 780,
  },
  subtext: {
    fontSize: 16,
    lineHeight: 1.65,
    color: "#94a3b8",
    maxWidth: 620,
    margin: "0 0 30px",
  },
  heroButtons: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  ctaPrimary: {
    padding: "13px 28px",
    borderRadius: 999,
    fontSize: 14,
    fontWeight: 600,
  },
  ctaSecondary: {
    padding: "13px 26px",
    borderRadius: 999,
    fontSize: 14,
    fontWeight: 600,
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: "0.18em",
    color: "#a78bfa",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 18,
  },
  featureCard: {
    padding: 26,
    borderRadius: 20,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  iconBox: {
    fontSize: 13,
    fontWeight: 800,
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: "0.08em",
    padding: "6px 12px",
    borderRadius: 10,
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid rgba(167, 139, 250, 0.22)",
    alignSelf: "flex-start",
  },
  cardTitle: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
  },
  cardDesc: {
    margin: 0,
    fontSize: 14,
    lineHeight: 1.6,
    color: "#94a3b8",
  },
  serverCard: {
    padding: "28px 30px",
    borderRadius: 22,
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  serverHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    flexWrap: "wrap",
  },
  serverTitle: {
    margin: "6px 0 0",
    fontSize: 24,
    fontWeight: 700,
    letterSpacing: "-0.02em",
  },
  statusPill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "7px 14px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    fontFamily: "'JetBrains Mono', monospace",
    color: "#67e8f9",
    background: "rgba(34, 211, 238, 0.12)",
    border: "1px solid rgba(34, 211, 238, 0.35)",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 18,
    borderTop: "1px solid rgba(167, 139, 250, 0.18)",
    paddingTop: 20,
  },
  statItem: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  statValue: {
    fontSize: 17,
    fontWeight: 700,
    color: "#f8fafc",
  },
  statLabel: {
    fontSize: 12,
    color: "#94a3b8",
  },
  footer: {
    padding: "22px 28px",
    borderRadius: 20,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 16,
  },
  contactRow: {
    marginTop: 8,
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
    fontSize: 14,
    color: "#94a3b8",
  },
  divider: {
    color: "rgba(148, 163, 184, 0.35)",
  },
};