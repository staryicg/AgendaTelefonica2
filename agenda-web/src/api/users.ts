import { API_URL } from "./http";

export type RegisterBody = { username: string; email: string; password: string; };

export async function registerApi(body: RegisterBody) {
  // Enviamos ambos estilos por compatibilidad
  const payload = {
    username: body.username, email: body.email, password: body.password,
    Username: body.username, Email: body.email, Password: body.password,
  };

  const res = await fetch(`${API_URL}/api/AppUser/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/plain" },
    body: JSON.stringify(payload),
  });

  const text = await res.text().catch(() => "");
  let data: any = null;
  try { data = text ? JSON.parse(text) : null; } catch {}

  if (!res.ok) {
    const msg = (data && (data.title || data.message || data.error)) || text || "Error al registrar";
    throw new Error(msg);
  }
  return data ?? text ?? true;
}
