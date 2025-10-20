import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { AuthUser } from "../types";
import { loginApi } from "../api/auth";

type AuthContextType = {
  user: AuthUser | null;
  token: string | null;
  initializing: boolean;                         // 👈 clave
  login: (usernameOrEmail: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [initializing, setInitializing] = useState(true); // 👈

  useEffect(() => {
    try {
      const t = localStorage.getItem("token");
      const u = localStorage.getItem("user");
      if (t) setToken(t);
      if (u) setUser(JSON.parse(u));
    } finally {
      setInitializing(false); // 👈 hasta cargar localStorage no decidas
    }
  }, []);

  const login = async (usernameOrEmail: string, password: string) => {
    const result = await loginApi(usernameOrEmail, password);

    if (typeof result === "string") {
      setToken(result);
      localStorage.setItem("token", result);
      setUser(null);
      localStorage.removeItem("user");
      return;
    }

    setToken(result.token);
    localStorage.setItem("token", result.token);

    if (result.user) {
      const safeUser: AuthUser = {
        id: result.user.id,
        username: result.user.username,
        email: result.user.email ?? "",
      };
      setUser(safeUser);
      localStorage.setItem("user", JSON.stringify(safeUser));
    } else {
      setUser(null);
      localStorage.removeItem("user");
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const value = useMemo(() => ({ user, token, initializing, login, logout }), [user, token, initializing]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
