import { useState, useEffect, useRef } from "react";

const WS_BASE = "ws://localhost:8080/ws";

export default function Room({ room, roomPassword, token, username, onLeave }) {
  const [code, setCode] = useState(room.code || "");
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const wsRef = useRef(null);
  const chatEndRef = useRef(null);

  // Voice chat state & refs
  const peerRef = useRef(null);
  const localStreamRef = useRef(null);
  const audioRef = useRef(null);
  const [inVoice, setInVoice] = useState(false);
  const [muted, setMuted] = useState(false);

  const sendVoice = (data) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send("VOICE:" + JSON.stringify(data));
    }
  };

  const createPeer = () => {
    const pc = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });

    pc.onicecandidate = (e) => {
      if (e.candidate) sendVoice({ type: "ice", candidate: e.candidate });
    };

    pc.ontrack = (e) => {
      if (audioRef.current) audioRef.current.srcObject = e.streams[0];
    };

    localStreamRef.current
      ?.getTracks()
      .forEach((track) => pc.addTrack(track, localStreamRef.current));

    peerRef.current = pc;
    return pc;
  };

  const handleVoiceSignal = async (data) => {
    try {
      if (data.type === "offer") {
        if (!localStreamRef.current) {
          localStreamRef.current = await navigator.mediaDevices.getUserMedia({
            audio: true,
          });
          setInVoice(true);
        }
        const pc = createPeer();
        await pc.setRemoteDescription(data.offer);
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        sendVoice({ type: "answer", answer });
      } else if (data.type === "answer" && peerRef.current) {
        await peerRef.current.setRemoteDescription(data.answer);
      } else if (data.type === "ice" && peerRef.current) {
        await peerRef.current.addIceCandidate(data.candidate);
      }
    } catch (err) {
      console.error("Voice signal error:", err);
    }
  };

  const joinVoice = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      localStreamRef.current = stream;
      const pc = createPeer();
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      sendVoice({ type: "offer", offer });
      setInVoice(true);
    } catch (err) {
      console.error("Microphone access error:", err);
    }
  };

  const toggleMute = () => {
    const track = localStreamRef.current?.getAudioTracks()[0];
    if (track) {
      track.enabled = !track.enabled;
      setMuted(!track.enabled);
    }
  };

  const leaveVoice = () => {
    localStreamRef.current?.getTracks().forEach((t) => t.stop());
    peerRef.current?.close();
    localStreamRef.current = null;
    peerRef.current = null;
    setInVoice(false);
    setMuted(false);
  };

  useEffect(() => {
    const wsUrl = `${WS_BASE}/${room.roomCode}?token=${encodeURIComponent(
      token
    )}&password=${encodeURIComponent(roomPassword || "")}`;

    const ws = new WebSocket(wsUrl);
    ws.onmessage = (event) => {
      const msg = event.data;
      if (msg.startsWith("USERS:")) {
        setUsers(msg.replace("USERS:", "").split(",").filter(Boolean));
      } else if (msg.startsWith("CHAT:")) {
        setMessages((prev) => [...prev, msg.replace("CHAT:", "")]);
      } else if (msg.startsWith("VOICE:")) {
        const signal = JSON.parse(msg.slice(6));
        handleVoiceSignal(signal);
      } else {
        setCode(msg);
      }
    };

    wsRef.current = ws;
    return () => {
      leaveVoice();
      ws.close();
    };
  }, [room.roomCode, roomPassword, token]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleCodeChange = (e) => {
    const newCode = e.target.value;
    setCode(newCode);
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(newCode);
    }
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (
      !chatInput.trim() ||
      !wsRef.current ||
      wsRef.current.readyState !== WebSocket.OPEN
    ) {
      return;
    }
    wsRef.current.send(`CHAT:${username}: ${chatInput.trim()}`);
    setChatInput("");
  };

  return (
    <div style={s.page}>
      <audio ref={audioRef} autoPlay />

      {/* Floating Glass Header */}
      <header className="cs-glass" style={s.header}>
        <div style={s.headerLeft}>
          <span className="cs-live-dot" />
          <span className="cs-gradient-text" style={s.brand}>
            CODESYNC
          </span>
          <span style={s.divider} />
          <span style={s.roomName}>{room.name}</span>
          <span style={s.codeBadge}>{room.roomCode}</span>
        </div>

        <div style={s.headerRight}>
          {!inVoice ? (
            <button onClick={joinVoice} className="cs-btn-ghost" style={s.voiceBtn}>
              Join Voice
            </button>
          ) : (
            <>
              <button onClick={toggleMute} className="cs-btn-ghost" style={s.voiceBtn}>
                {muted ? "Unmute" : "Mute"}
              </button>
              <button onClick={leaveVoice} className="cs-btn-ghost" style={s.leaveVoiceBtn}>
                Leave Voice
              </button>
            </>
          )}

          <span style={s.onlinePill}>{users.length || 1} online</span>
          <button onClick={onLeave} className="cs-btn-ghost" style={s.leaveBtn}>
            ← Dashboard
          </button>
        </div>
      </header>

      {/* Only Two Main Sections: 1. Code | 2. Chat */}
      <div className="cs-room-split" style={s.split}>
        {/* SECTION 1: Collaborative Code Editor */}
        <section className="cs-glass" style={s.codePanel}>
          <div style={s.panelHeader}>
            <div style={s.windowDots}>
              <span style={{ ...s.dot, background: "#a78bfa" }} />
              <span style={{ ...s.dot, background: "#60a5fa" }} />
              <span style={{ ...s.dot, background: "#22d3ee" }} />
            </div>
            <span style={s.panelTitle}>CODE</span>
            <span style={s.syncLabel}>Live Sync</span>
          </div>

          <textarea
            style={s.editor}
            value={code}
            onChange={handleCodeChange}
            placeholder="// Start coding together..."
            spellCheck={false}
          />
        </section>

        {/* SECTION 2: Real-Time Team Chat */}
        <aside className="cs-glass cs-chat-panel" style={s.chatPanel}>
          <div style={s.panelHeader}>
            <span style={s.panelTitle}>CHAT</span>
            <span style={s.userListText}>
              {users.length === 0 ? username : users.join(", ")}
            </span>
          </div>

          <div style={s.messages}>
            {messages.length === 0 && (
              <div style={s.emptyChat}>
                No messages yet. Say hello to your team.
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} style={s.msgBubble}>
                {m}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendChat} style={s.chatForm}>
            <input
              className="cs-input"
              style={s.chatInput}
              placeholder="Message team..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
            />
            <button type="submit" className="cs-btn-neon" style={s.sendBtn}>
              Send
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}

const s = {
  page: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    padding: 16,
    gap: 14,
  },
  header: {
    padding: "12px 22px",
    borderRadius: 18,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    flexWrap: "wrap",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  brand: {
    fontWeight: 800,
    fontSize: 13,
    letterSpacing: "0.2em",
  },
  divider: {
    width: 1,
    height: 16,
    background: "rgba(148, 163, 184, 0.25)",
  },
  roomName: {
    fontSize: 15,
    fontWeight: 600,
  },
  codeBadge: {
    fontSize: 11,
    fontWeight: 600,
    fontFamily: "JetBrains Mono, monospace",
    padding: "3px 10px",
    borderRadius: 999,
    background: "rgba(139, 92, 246, 0.2)",
    color: "#c4b5fd",
    border: "1px solid rgba(139, 92, 246, 0.4)",
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexWrap: "wrap",
  },
  voiceBtn: {
    padding: "6px 14px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    color: "#a7f3d0",
    border: "1px solid rgba(52, 211, 153, 0.35)",
  },
  leaveVoiceBtn: {
    padding: "6px 14px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    color: "#fca5a5",
    border: "1px solid rgba(248, 113, 113, 0.35)",
  },
  onlinePill: {
    fontSize: 12,
    fontWeight: 600,
    padding: "5px 12px",
    borderRadius: 999,
    background: "rgba(34, 211, 238, 0.14)",
    color: "#67e8f9",
    border: "1px solid rgba(34, 211, 238, 0.35)",
  },
  leaveBtn: {
    padding: "7px 16px",
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
  },
  split: {
    flex: 1,
    display: "flex",
    gap: 14,
    minHeight: 0,
  },
  codePanel: {
    flex: 1,
    borderRadius: 20,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    minWidth: 0,
  },
  panelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    padding: "12px 18px",
    borderBottom: "1px solid rgba(167, 139, 250, 0.18)",
    background: "rgba(255, 255, 255, 0.02)",
  },
  windowDots: {
    display: "flex",
    gap: 6,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: "50%",
    boxShadow: "0 0 8px currentColor",
  },
  panelTitle: {
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: "0.18em",
    color: "#c4b5fd",
  },
  syncLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: "#22d3ee",
  },
  editor: {
    flex: 1,
    width: "100%",
    border: "none",
    background: "rgba(4, 6, 15, 0.55)",
    color: "#e2e8f0",
    padding: "22px 24px",
    fontSize: 15,
    fontFamily: "'JetBrains Mono', Consolas, monospace",
    lineHeight: 1.65,
    outline: "none",
    resize: "none",
  },
  chatPanel: {
    width: 340,
    borderRadius: 20,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  userListText: {
    fontSize: 12,
    color: "#94a3b8",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: 180,
  },
  messages: {
    flex: 1,
    padding: 16,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  emptyChat: {
    color: "#64748b",
    fontSize: 13,
    textAlign: "center",
    marginTop: 24,
  },
  msgBubble: {
    padding: "10px 14px",
    borderRadius: 14,
    fontSize: 13,
    lineHeight: 1.45,
    background:
      "linear-gradient(135deg, rgba(124, 58, 237, 0.22), rgba(59, 130, 246, 0.16))",
    border: "1px solid rgba(167, 139, 250, 0.25)",
    color: "#f1f5f9",
    wordBreak: "break-word",
  },
  chatForm: {
    display: "flex",
    gap: 8,
    padding: 12,
    borderTop: "1px solid rgba(167, 139, 250, 0.18)",
    background: "rgba(4, 6, 15, 0.45)",
  },
  chatInput: {
    flex: 1,
    padding: "10px 14px",
    borderRadius: 999,
    fontSize: 13,
    minWidth: 0,
  },
  sendBtn: {
    padding: "10px 18px",
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
  },
};