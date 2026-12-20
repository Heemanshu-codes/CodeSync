import { useState, useEffect } from "react";
import "./index.css";
import Landing from "./Landing";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Room from "./Room";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [username, setUsername] = useState(localStorage.getItem("username") || "");
  const [page, setPage] = useState(token ? "dashboard" : "landing");

  const [activeRoom, setActiveRoom] = useState(null);
  const [activeRoomPass, setActiveRoomPass] = useState("");

  // Catch Google OAuth redirect token from URL hash (#id_token=...)
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || !hash.includes("id_token=")) return;

    const params = new URLSearchParams(hash.substring(1));
    const idToken = params.get("id_token");
    if (!idToken) return;

    // Clean the URL so the token isn't left sitting in the address bar
    window.history.replaceState(null, "", window.location.pathname);

    fetch("http://localhost:8080/api/oauth/google", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential: idToken }),
    })
      .then((res) => (res.ok ? res.json() : Promise.reject("Google login failed")))
      .then((data) => {
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        setToken(data.token);
        setUsername(data.username);
        setPage("dashboard");
      })
      .catch((err) => {
        console.error(err);
        setPage("login");
      });
  }, []);

  const handleAuthSuccess = (newToken, newUser) => {
    setToken(newToken);
    setUsername(newUser);
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setToken("");
    setUsername("");
    setActiveRoom(null);
    setActiveRoomPass("");
    setPage("landing");
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh", color: "#f8fafc" }}>
      {/* Shared 3D Neon Background */}
      <div className="cs-bg-stage">
        <div className="cs-bg-grid" />
        <div className="cs-orb cs-orb-1" />
        <div className="cs-orb cs-orb-2" />
        <div className="cs-orb cs-orb-3" />
      </div>

      {/* App Layer */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {page === "landing" && (
          <Landing
            onGoToLogin={() => setPage("login")}
            onGoToRegister={() => setPage("register")}
          />
        )}

        {page === "login" && (
          <Login
            onLoginSuccess={handleAuthSuccess}
            onSwitchToRegister={() => setPage("register")}
          />
        )}

        {page === "register" && (
          <Register
            onRegisterSuccess={handleAuthSuccess}
            onSwitchToLogin={() => setPage("login")}
          />
        )}

        {page === "dashboard" && (
          <Dashboard
            token={token}
            username={username}
            onLogout={handleLogout}
            onEnterRoom={(roomData, password) => {
              setActiveRoom(roomData);
              setActiveRoomPass(password || "");
              setPage("room");
            }}
          />
        )}

        {page === "room" && activeRoom && (
          <Room
            room={activeRoom}
            roomPassword={activeRoomPass}
            token={token}
            username={username}
            onLeave={() => {
              setActiveRoom(null);
              setActiveRoomPass("");
              setPage("dashboard");
            }}
          />
        )}
      </div>
    </div>
  );
}