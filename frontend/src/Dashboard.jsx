import { useState, useEffect } from "react";

const API_BASE = "http://localhost:8080/api";

export default function Dashboard({ token, username, onEnterRoom, onLogout }) {
  const [rooms, setRooms] = useState([]);
  const [roomName, setRoomName] = useState("");
  const [roomPassword, setRoomPassword] = useState("");
  const [error, setError] = useState("");

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [joinPass, setJoinPass] = useState("");
  const [joinError, setJoinError] = useState("");

  const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  });

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await fetch(`${API_BASE}/rooms`, { headers: authHeaders() });
      if (res.status === 401) {
        onLogout();
        return;
      }
      if (res.ok) setRooms(await res.json());
    } catch {
      setError("Could not load rooms from server.");
    }
  };

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    setError("");
    if (!roomName.trim()) return;

    try {
      const res = await fetch(`${API_BASE}/rooms`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          name: roomName,
          roomPassword,
          code: "// Welcome to CodeSync\n// Start typing to collaborate live...\n",
        }),
      });

      if (!res.ok) {
        setError((await res.text()) || "Failed to create room.");
        return;
      }

      const createdRoom = await res.json();
      setRoomName("");
      setRoomPassword("");
      onEnterRoom(createdRoom, roomPassword);
    } catch {
      setError("Could not connect to backend server.");
    }
  };

  const handleJoinRoom = async (e) => {
    e.preventDefault();
    setJoinError("");

    try {
      const res = await fetch(`${API_BASE}/rooms/join/${selectedRoom.roomCode}`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ roomPassword: joinPass }),
      });

      if (res.status === 403) {
        setJoinError("Wrong password, try again.");
        return;
      }
      if (!res.ok) {
        setJoinError("Room not found.");
        return;
      }

      const roomData = await res.json();
      setSelectedRoom(null);
      setJoinPass("");
      onEnterRoom(roomData, joinPass);
    } catch {
      setJoinError("Could not connect to backend server.");
    }
  };

  return (
    <div style={s.page}>
      {/* Top Navbar */}
      <header className="cs-glass" style={s.nav}>
        <div style={s.brandRow}>
          <span className="cs-live-dot" />
          <span className="cs-gradient-text" style={s.brand}>
            CODESYNC
          </span>
        </div>
        <div style={s.navRight}>
          <span style={{ fontSize: 13, color: "#94a3b8" }}>
            <b style={{ color: "#f8fafc" }}>{username}</b>
          </span>
          <button onClick={onLogout} className="cs-btn-ghost" style={s.pillBtn}>
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={s.container}>
        <div style={s.hero}>
          <h1 style={s.headline}>
            Code together in{" "}
            <span className="cs-gradient-text">real time</span>
          </h1>
          <p style={s.sub}>
            Create a room or click any active session below to jump straight into
            live code and chat.
          </p>
        </div>

        {/* Create Room Glass Bar */}
        <form onSubmit={handleCreateRoom} className="cs-glass" style={s.createBar}>
          <input
            className="cs-input"
            style={{ ...s.input, flex: 1 }}
            placeholder="Room name (e.g. Backend Sprint)"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            required
          />
          <input
            className="cs-input"
            style={{ ...s.input, flex: 1 }}
            type="password"
            placeholder="Room password (optional)"
            value={roomPassword}
            onChange={(e) => setRoomPassword(e.target.value)}
          />
          <button type="submit" className="cs-btn-neon" style={s.createBtn}>
            + Create &amp; Enter
          </button>
        </form>

        {error && <p style={s.error}>{error}</p>}

        {/* Active Rooms Grid */}
        <div style={s.gridHeader}>
          <span style={s.gridLabel}>ACTIVE ROOMS</span>
          <span style={s.gridCount}>{rooms.length}</span>
        </div>

        <div style={s.grid}>
          {rooms.length === 0 && (
            <div className="cs-glass" style={s.emptyCard}>
              No rooms yet. Create your first room above.
            </div>
          )}
          {rooms.map((room) => (
            <div
              key={room.id}
              className="cs-glass cs-card-3d"
              style={s.roomCard}
              onClick={() => {
                setSelectedRoom(room);
                setJoinPass("");
                setJoinError("");
              }}
            >
              <div style={s.roomTop}>
                <h3 style={s.roomName}>{room.name}</h3>
                <span style={room.hasPassword ? s.badgePrivate : s.badgeOpen}>
                  {room.hasPassword ? "Private" : "Open"}
                </span>
              </div>
              <div style={s.roomFooter}>
                <span style={{ color: "#94a3b8", fontSize: 13 }}>
                  Code:{" "}
                  <b style={{ color: "#c4b5fd", fontFamily: "JetBrains Mono, monospace" }}>
                    {room.roomCode}
                  </b>
                </span>
                <span style={{ color: "#22d3ee", fontSize: 13, fontWeight: 600 }}>
                  Enter →
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Join Password Modal */}
      {selectedRoom && (
        <div style={s.modalBg}>
          <form onSubmit={handleJoinRoom} className="cs-glass" style={s.modal}>
            <span className="cs-gradient-text" style={s.modalTag}>
              JOIN ROOM
            </span>
            <h2 style={{ margin: "6px 0 4px", fontSize: 22 }}>
              {selectedRoom.name}
            </h2>
            <p style={{ margin: "0 0 14px", fontSize: 13, color: "#94a3b8" }}>
              Code: {selectedRoom.roomCode}
            </p>

            {selectedRoom.hasPassword && (
              <input
                className="cs-input"
                style={{ ...s.input, width: "100%", marginBottom: 8 }}
                type="password"
                placeholder="Enter room password"
                value={joinPass}
                onChange={(e) => setJoinPass(e.target.value)}
                required
                autoFocus
              />
            )}

            {joinError && <p style={s.error}>{joinError}</p>}

            <div style={s.modalActions}>
              <button
                type="button"
                className="cs-btn-ghost"
                style={s.pillBtn}
                onClick={() => setSelectedRoom(null)}
              >
                Cancel
              </button>
              <button type="submit" className="cs-btn-neon" style={s.pillBtn}>
                Enter Room →
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    padding: "20px 20px 60px",
  },
  nav: {
    maxWidth: 1080,
    margin: "0 auto 44px",
    padding: "14px 24px",
    borderRadius: 999,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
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
  navRight: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  pillBtn: {
    padding: "8px 18px",
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
  },
  container: {
    maxWidth: 1040,
    margin: "0 auto",
  },
  hero: {
    textAlign: "center",
    marginBottom: 30,
  },
  headline: {
    fontSize: "clamp(30px, 5vw, 48px)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    margin: "0 0 10px",
  },
  sub: {
    color: "#94a3b8",
    fontSize: 15,
    margin: 0,
  },
  createBar: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    padding: 16,
    borderRadius: 20,
    marginBottom: 36,
  },
  input: {
    padding: "12px 16px",
    borderRadius: 12,
    fontSize: 14,
    minWidth: 180,
  },
  createBtn: {
    padding: "12px 24px",
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
  gridHeader: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  gridLabel: {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: "0.14em",
    color: "#94a3b8",
  },
  gridCount: {
    fontSize: 12,
    fontWeight: 700,
    padding: "2px 10px",
    borderRadius: 999,
    background: "rgba(139, 92, 246, 0.2)",
    color: "#c4b5fd",
    border: "1px solid rgba(139, 92, 246, 0.35)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: 18,
  },
  emptyCard: {
    padding: 28,
    borderRadius: 18,
    color: "#94a3b8",
    fontSize: 14,
    gridColumn: "1 / -1",
    textAlign: "center",
  },
  roomCard: {
    padding: 22,
    borderRadius: 18,
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    gap: 18,
  },
  roomTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  roomName: {
    margin: 0,
    fontSize: 17,
    fontWeight: 600,
  },
  badgePrivate: {
    fontSize: 11,
    fontWeight: 600,
    padding: "4px 10px",
    borderRadius: 999,
    background: "rgba(139, 92, 246, 0.18)",
    color: "#c4b5fd",
    border: "1px solid rgba(139, 92, 246, 0.4)",
  },
  badgeOpen: {
    fontSize: 11,
    fontWeight: 600,
    padding: "4px 10px",
    borderRadius: 999,
    background: "rgba(34, 211, 238, 0.15)",
    color: "#67e8f9",
    border: "1px solid rgba(34, 211, 238, 0.35)",
  },
  roomFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  error: {
    color: "#f87171",
    fontSize: 13,
    margin: "8px 0 0",
  },
  modalBg: {
    position: "fixed",
    inset: 0,
    background: "rgba(3, 5, 14, 0.72)",
    backdropFilter: "blur(6px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    zIndex: 50,
  },
  modal: {
    width: "100%",
    maxWidth: 360,
    padding: 28,
    borderRadius: 22,
  },
  modalTag: {
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: "0.18em",
  },
  modalActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 18,
  },
};