import { API_URL } from "./http";

export async function loginApi(usernameOrEmail: string, password: string) {
  const res = await fetch(`${API_URL}/api/AppUser/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usernameOrEmail, password }),
  });

  const raw = await res.text().catch(() => "");
  let data: any = null;
  try { data = raw ? JSON.parse(raw) : null; } catch {}

  if (!res.ok) {
    const msg = (data && (data.message || data.error || data.title)) || raw || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  // esperamos: { id, username, email, createdAt }
  if (!data || typeof data.id !== "number" || !data.username) {
    throw new Error("Respuesta de login no válida. Esperaba { id, username, email }.");
  }
  return data;
}
