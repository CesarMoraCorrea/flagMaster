import { useEffect, useState } from "react";
import { api } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function History() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  useEffect(() => { api.get("/api/game/history", token).then((r) => setItems(r.history || [])).catch(() => setItems([])); }, [token]);
  return (
    <div className="grid gap-4">
      <div className="text-2xl font-semibold">Historial</div>
      <ul className="grid gap-2">
        {items.map((it) => (
          <li key={it._id} className="card p-4 flex items-center justify-between">
            <div className="font-medium">{it.country}</div>
            <div className="opacity-80">{it.correct ? "✔" : "✘"} — {it.timeTaken}s</div>
          </li>
        ))}
      </ul>
    </div>
  );
}