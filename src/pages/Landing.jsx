import { useEffect, useState } from "react";
import { api } from "../lib/api.js";

export default function Landing() {
  const [flag, setFlag] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => {
    let stop = false;
    async function tick() {
      try {
        const r = await api.get("/api/game/countries");
        if (!stop) setFlag(r.flag);
        setErr("");
      } catch {
        setErr("No se pudo cargar bandera");
      }
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => { stop = true; clearInterval(id); };
  }, []);
  return (
    <div className="grid place-items-center">
      <div className="card p-8 grid gap-4 place-items-center w-full max-w-lg">
        <div className="text-2xl font-semibold">Bienvenido a Flag Master</div>
        <img src={flag} alt="Bandera" className="w-72 h-44 object-contain rounded" />
        <div className="text-sm opacity-80">Nueva bandera cada segundo</div>
        {err && <p className="text-red-400 mt-2">{err}</p>}
      </div>
    </div>
  );
}