import { API_URL } from "./http";

export type RegisterBody = {
  Username: string;
  Email: string;
  Password: string;
};

export async function registerApi(body: RegisterBody) {
  const res = await fetch(`${API_URL}/AppUser/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json", accept: "application/json, text/plain" },
    body: JSON.stringify(body),
  });

  const text = await res.text().catch(() => "");
  if (!res.ok) {
    try {
      const data = JSON.parse(text);
      throw new Error(data?.title || data?.message || text || "Error al registrar");
    } catch {
      throw new Error(text || "Error al registrar");
    }
  }
  // Algunas APIs devuelven usuario o texto; devolvemos lo que venga
  try { return JSON.parse(text); } catch { return text; }
}
