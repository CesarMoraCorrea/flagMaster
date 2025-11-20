import { useEffect, useRef, useState } from "react";
import { api } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Game() {
  const { token } = useAuth();
  const [q, setQ] = useState(null);
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(null);
  const [toast, setToast] = useState(null);
  const tRef = useRef(null);
  async function load() {
    try { setQ(await api.get("/api/game/countries", token)); } catch { setMsg("No se pudo cargar"); }
  }
  useEffect(() => { load(); }, []);
  useEffect(() => () => { if (tRef.current) clearTimeout(tRef.current); }, []);
  async function submit(opt) {
    try {
      const selected = opt;
      const correct = q.correct;
      const r = await api.post("/api/game/submit", { country: correct, answer: selected, timeTaken: 3 }, token);
      setOk(r.result.correct);
      setMsg(r.result.correct ? "¡Correcto!" : "Fallaste");
      const text = r.result.correct ? `Correcto: ${correct}` : `Incorrecto: ${selected} → ${correct}`;
      setToast({ text, type: r.result.correct ? "success" : "error" });
      if (tRef.current) clearTimeout(tRef.current);
      tRef.current = setTimeout(() => { setToast(null); }, 2000);
      await load();
    } catch { setMsg("Error al enviar"); }
  }
  if (!q) return <div className="min-h-[70vh] grid place-items-center"><div className="card p-8">Cargando...</div></div>;
  return (
    <div className="min-h-[70vh] grid place-items-center">
      {toast && (
        <div className={`toast ${toast.type}`}>
          <div className="inner">{toast.text}</div>
        </div>
      )}
      <div className="card p-8 grid gap-4 w-full max-w-2xl">
        <div className="text-xl font-semibold">¿De qué país es esta bandera?</div>
        <div className="grid place-items-center">
          <img src={q.flag} alt="Bandera" className="w-80 h-48 object-contain rounded" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 justify-items-center">
          {q.options.map((o) => (
            <button key={o} onClick={() => submit(o)} className="btn secondary option" title={o}><span className="btn-label">{o}</span></button>
          ))}
        </div>
      </div>
    </div>
  );
}