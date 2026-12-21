import React from "react";

export default function Landing({ onGoToLogin, onGoToRegister }) {
  // Replace with your actual details
  const DEVELOPER_NAME = "Himanshu";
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
            Code, talk &amp; ship{" "}
            <span className="cs-gradient-text">together live</span>
          </h1>

          <p style={s.subtext}>
            Shared coding rooms powered by React, Spring Boot, WebSockets,
            WebRTC, and Redis. Write code in real time, talk inside the room,
            and scale smoothly to 50–100+ concurrent users with JWT security.
          </p>

          <div style={s.heroButtons}>
            <button onClick={onGoToLogin} className="cs-btn-neon" style={s.ctaPrimary}>
              Sign In to Workspace →
            </button>
            <button onClick={onGoToRegister} className="cs-btn-ghost" style={s.ctaSecondary}>
              Create Free Account
            </button>
          </div>

          {/* Live Room Code Preview Mockup */}
          <div className="cs-glass" style={s.previewCard}>
            <div style={s.previewHeader}>
              <div style={s.dots}>
                <span style={{ ...s.dot, background: "#ef4444" }} />
                <span style={{ ...s.dot, background: "#f59e0b" }} />
                <span style={{ ...s.dot, background: "#10b981" }} />
              </div>
              <span style={s.previewFile}>room/A7X9K2 · CodeSyncHandler.java</span>
              <span style={s.liveBadge}>● Live · Voice Active</span>
            </div>
            <pre style={s.codeBlock}>
              <code>{`// Batched DB writes keep 50–100+ users fast
@Scheduled(fixedRate = 3000)
public void flushCodeToDb() {
    dirtyRooms.keySet().forEach(this::syncToDatabase);
}`}</code>
            </pre>
          </div>
        </section>

        {/* Core Features Grid */}
        <section style={s.section}>
          <div style={s.sectionLabel}>PLATFORM HIGHLIGHTS</div>
          <div style={s.grid}>
            <div className="cs-glass cs-card-3d" style={s.featureCard}>
              <div style={{ ...s.iconBox, color: "#22d3ee" }}>{"</>"}</div>
              <h3 style={s.cardTitle}>Real-Time Code Sync</h3>
              <p style={s.cardDesc}>
                Multiple developers code together in shared rooms with instant
                WebSocket updates, ordered message handling, and thread-safe
                session broadcasting.
              </p>
            </div>

            <div className="cs-glass cs-card-3d" style={s.featureCard}>
              <div style={{ ...s.iconBox, color: "#34d399" }}>VOICE</div>
              <h3 style={s.cardTitle}>WebRTC Voice Chat</h3>
              <p style={s.cardDesc}>
                Built-in peer-to-peer audio signaling over the same WebSocket
                connection so teams can join, mute, and talk right inside the
                coding room.
              </p>
            </div>

            <div className="cs-glass cs-card-3d" style={s.featureCard}>
              <div style={{ ...s.iconBox, color: "#f59e0b" }}>REDIS</div>
              <h3 style={s.cardTitle}>Redis Cache &amp; Batch Saves</h3>
              <p style={s.cardDesc}>
                Cache-aside room lookups cut DB reads dramatically while
                @Scheduled 3-second batch writes prevent database thrashing
                under load.
              </p>
            </div>

            <div className="cs-glass cs-card-3d" style={s.featureCard}>
              <div style={{ ...s.iconBox, color: "#a78bfa" }}>JWT</div>
              <h3 style={s.cardTitle}>Auth &amp; Access Control</h3>
              <p style={s.cardDesc}>
                Secured with JWT authentication, Google OAuth, and role-based
                access control (owner, editor, viewer) to manage who can edit
                each room.
              </p>
            </div>

            <div className="cs-glass cs-card-3d" style={s.featureCard}>
              <div style={{ ...s.iconBox, color: "#f472b6" }}>429</div>
              <h3 style={s.cardTitle}>IP Rate Limiting</h3>
              <p style={s.cardDesc}>
                Custom Spring Boot RateLimitFilter protects login and API
                endpoints against brute-force or spam traffic with 429 Too Many
                Requests responses.
              </p>
            </div>

            <div className="cs-glass cs-card-3d" style={s.featureCard}>
              <div style={{ ...s.iconBox, color: "#60a5fa" }}>API</div>
              <h3 style={s.cardTitle}>REST &amp; Live Chat</h3>
              <p style={s.cardDesc}>
                Clean Spring Boot REST APIs for room creation, invites, and
                saved code versions, paired with real-time room chat and live
                user presence.
              </p>
            </div>
          </div>
        </section>

        {/* Backend & Server Overview */}
        <section className="cs-glass" style={s.serverCard}>
          <div style={s.serverHeader}>
            <div>
              <div style={s.sectionLabel}>SERVER &amp; SCALABILITY</div>
              <h2 style={s.serverTitle}>Engineered for speed &amp; reliability</h2>
            </div>
            <div style={s.statusPill}>
              <span className="cs-live-dot" />
              <span>Backend: localhost:8080</span>
            </div>
          </div>

          <div style={s.statsGrid}>
            <div style={s.statItem}>
              <span style={s.statValue}>Spring Boot</span>
              <span style={s.statLabel}>REST, WebSocket &amp; Scheduling</span>
            </div>
            <div style={s.statItem}>
              <span style={s.statValue}>Redis Cache</span>
              <span style={s.statLabel}>@Cacheable &amp; @CacheEvict</span>
            </div>
            <div style={s.statItem}>
              <span style={s.statValue}>WebRTC</span>
              <span style={s.statLabel}>Live Room Voice Signaling</span>
            </div>
            <div style={s.statItem}>
              <span style={s.statValue}>JWT + 429</span>
              <span style={s.statLabel}>Auth &amp; IP Rate Limiting</span>
            </div>
            <div style={s.statItem}>
              <span style={s.statValue}>PostgreSQL</span>
              <span style={s.statLabel}>Persistent Room &amp; Version Data</span>
            </div>
            <div style={s.statItem}>
              <span style={s.statValue}>150ms Debounce</span>
              <span style={s.statLabel}>Smooth Low-Latency Broadcasts</span>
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
    maxWidth: 640,
    margin: "0 0 30px",
  },
  heroButtons: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 36,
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
  previewCard: {
    width: "100%",
    maxWidth: 680,
    borderRadius: 18,
    textAlign: "left",
    overflow: "hidden",
    border: "1px solid rgba(167, 139, 250, 0.25)",
  },
  previewHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "11px 16px",
    background: "rgba(15, 23, 42, 0.7)",
    borderBottom: "1px solid rgba(167, 139, 250, 0.16)",
    fontSize: 12,
    gap: 8,
    flexWrap: "wrap",
  },
  dots: { display: "flex", gap: 6 },
  dot: { width: 10, height: 10, borderRadius: "50%" },
  previewFile: {
    color: "#94a3b8",
    fontFamily: "'JetBrains Mono', monospace",
  },
  liveBadge: {
    color: "#34d399",
    fontWeight: 600,
  },
  codeBlock: {
    margin: 0,
    padding: "18px 20px",
    color: "#e2e8f0",
    fontSize: 13,
    lineHeight: 1.65,
    overflowX: "auto",
    fontFamily: "'JetBrains Mono', monospace",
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
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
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