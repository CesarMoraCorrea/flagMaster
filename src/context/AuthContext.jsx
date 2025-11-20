import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("fm_token") || "");
  const [user, setUser] = useState(null);
  useEffect(() => { if (token) localStorage.setItem("fm_token", token); else localStorage.removeItem("fm_token"); }, [token]);
  const logout = () => { setToken(""); setUser(null); };
  return <Ctx.Provider value={{ token, setToken, user, setUser, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() { return useContext(Ctx); }