import { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { token } = useAuth();
  const [u, setU] = useState(null);
  useEffect(() => { api.get("/api/auth/me", token).then((r) => setU(r.user)).catch(() => setU(null)); }, [token]);
  if (!u) return <div className="grid place-items-center"><div className="card p-8">Cargando...</div></div>;
  return (
    <div className="grid place-items-center">
      <div className="card p-8 grid gap-2 w-full max-w-lg">
        <div className="text-xl font-semibold">Perfil</div>
        <div className="font-medium">{u.name}</div>
        <div className="opacity-80">{u.email}</div>
        <div className="mt-2">Aciertos: {u.stats?.totalCorrect || 0} — Juegos: {u.stats?.totalGames || 0} — Precisión: {u.stats?.accuracy || 0}%</div>
      </div>
    </div>
  );
}