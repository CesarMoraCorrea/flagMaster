import { useState } from "react";
import { api } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { setToken, setUser } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  async function onSubmit(e) {
    e.preventDefault();
    try {
      const r = await api.post("/api/auth/login", { email, password });
      setToken(r.token); setUser(r.user); setErr("");
      navigate("/game");
    } catch {
      setErr("Credenciales inválidas");
    }
  }
  return (
    <form onSubmit={onSubmit} className="card p-8 max-w-md mx-auto grid gap-3">
      <div className="text-xl font-semibold">Iniciar sesión</div>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="input" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="input" />
      <button className="btn">Entrar</button>
      {err && <p className="text-red-400">{err}</p>}
    </form>
  );
}