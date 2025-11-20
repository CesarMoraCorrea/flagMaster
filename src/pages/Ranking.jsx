import { useEffect, useState } from "react";
import { api } from "../lib/api.js";

export default function Ranking() {
  const [list, setList] = useState([]);
  useEffect(() => { api.get("/api/game/ranking").then((r) => setList(r.ranking)).catch(() => setList([])); }, []);
  return (
    <div className="grid gap-4">
      <div className="text-2xl font-semibold">Ranking</div>
      <ul className="grid gap-2">
        {list.map((p, i) => (
          <li key={i} className="card p-4 flex items-center justify-between">
            <div className="font-medium">{i + 1}. {p.name}</div>
            <div className="opacity-80">{p.totalCorrect} aciertos ({p.accuracy}%)</div>
          </li>
        ))}
      </ul>
    </div>
  );
}