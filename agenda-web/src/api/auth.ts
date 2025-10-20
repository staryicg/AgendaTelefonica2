import { API_URL } from "./http";

export type LoginOk =
  | { token: string; user?: { id: number; username: string; email?: string } } // JSON
  | string; // token plano (text/plain)

export async function loginApi(usernameOrEmail: string, password: string): Promise<LoginOk> {
  const res = await fetch(`${API_URL}/AppUser/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "accept": "application/json, text/plain" },
    body: JSON.stringify({ UsernameOrEmail: usernameOrEmail, Password: password }),
  });

  const ct = res.headers.get("content-type") || "";
  const text = await res.text().catch(() => "");

  if (!res.ok) {
    // intenta extraer mensaje legible
    try {
      const data = JSON.parse(text);
      throw new Error(data?.title || data?.message || text || "Error de autenticación");
    } catch {
      throw new Error(text || "Error de autenticación");
    }
  }

  // Soporta JSON o texto
  if (ct.includes("application/json")) {
    try {
      return JSON.parse(text);
    } catch {
      // por si viene JSON mal formateado
      return text; // token plano
    }
  }
  return text; // token plano (text/plain)
}
