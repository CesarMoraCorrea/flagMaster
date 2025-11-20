import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Game from "./pages/Game.jsx";
import Ranking from "./pages/Ranking.jsx";
import Profile from "./pages/Profile.jsx";
import History from "./pages/History.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";

function Nav() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="sticky top-0 z-10 backdrop-blur border-b border-white/10">
      <div className="container-page flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">Flag Master</Link>
        <div className="flex items-center gap-3">
          <Link to="/game" className="btn secondary">Jugar</Link>
          <Link to="/ranking" className="btn secondary">Ranking</Link>
          {token ? (
            <>
              <Link to="/profile" className="btn secondary">{user?.name || "Perfil"}</Link>
              <button onClick={() => { logout(); navigate("/"); }} className="btn">Salir</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn">Login</Link>
              <Link to="/register" className="btn secondary">Registro</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Protected({ children }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Nav />
      <div className="container-page">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/game" element={<Protected><Game /></Protected>} />
          <Route path="/ranking" element={<Ranking />} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="/history" element={<Protected><History /></Protected>} />
        </Routes>
      </div>
    </AuthProvider>
  );
}