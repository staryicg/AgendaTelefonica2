export const API_URL = "/api"; 

function getToken(): string | null {
  return localStorage.getItem("token");
}
function withAuth(init?: RequestInit): RequestInit {
  const token = getToken();
  const base: Record<string, string> = { "Content-Type": "application/json" };
  if (token) base["Authorization"] = `Bearer ${token}`;
  return { ...init, headers: { ...base, ...(init?.headers as Record<string,string>) } };
}
async function handle(res: Response) {
  if (res.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    if (window.location.pathname !== "/login") window.location.href = "/login";
    throw new Error("No autorizado");
  }
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`${res.status} ${res.statusText}: ${text}`);
  }
  if (res.status === 204) return null;
  const ct = res.headers.get("content-type") || "";
  return ct.includes("application/json") ? res.json() : res.text();
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, withAuth());
  return handle(res);
}
export async function apiPost<T>(path: string, data: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, withAuth({ method: "POST", body: JSON.stringify(data) }));
  return handle(res);
}
export async function apiPut(path: string, data: unknown): Promise<void> {
  const res = await fetch(`${API_URL}${path}`, withAuth({ method: "PUT", body: JSON.stringify(data) }));
  await handle(res);
}
export async function apiDelete(path: string): Promise<void> {
  const res = await fetch(`${API_URL}${path}`, withAuth({ method: "DELETE" }));
  await handle(res);
}
