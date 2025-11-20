const base = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

async function req(path, method = "GET", body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${base}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  if (!res.ok) throw new Error("http_error");
  return res.json();
}

export const api = {
  get: (p, t) => req(p, "GET", undefined, t),
  post: (p, b, t) => req(p, "POST", b, t)
};