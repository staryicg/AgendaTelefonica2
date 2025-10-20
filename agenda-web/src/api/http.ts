// BACKEND REAL
export const API_URL = "http://localhost:5105";

function baseHeaders(init?: RequestInit): RequestInit {
  const base: Record<string, string> = { "Content-Type": "application/json" };
  return { ...init, headers: { ...base, ...(init?.headers as Record<string, string>) } };
}

async function handle(res: Response) {
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`${res.status} ${res.statusText}${text ? `: ${text}` : ""}`);
  }
  if (res.status === 204) return null;
  const ct = res.headers.get("content-type") || "";
  return ct.includes("application/json") ? res.json() : res.text();
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, baseHeaders());
  return handle(res);
}
export async function apiPost<T>(path: string, data: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, baseHeaders({ method: "POST", body: JSON.stringify(data) }));
  return handle(res);
}
export async function apiPut(path: string, data: unknown): Promise<void> {
  const res = await fetch(`${API_URL}${path}`, baseHeaders({ method: "PUT", body: JSON.stringify(data) }));
  await handle(res);
}
export async function apiDelete(path: string): Promise<void> {
  const res = await fetch(`${API_URL}${path}`, baseHeaders({ method: "DELETE" }));
  await handle(res);
}
