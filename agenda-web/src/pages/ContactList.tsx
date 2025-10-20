import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { apiDelete, apiGet, apiPut } from "../api/http";
import type { Contact } from "../types";
import { useAuth } from "../auth/AuthContext";

export default function ContactList() {
  const { user, logout } = useAuth(); // 👈 usamos logout
  const [items, setItems] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string>("");

  // 🔎 Buscador
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const debounceRef = useRef<number | null>(null);

  useEffect(() => {
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => setDebounced(query.trim().toLowerCase()), 300);
    return () => { if (debounceRef.current) window.clearTimeout(debounceRef.current); };
  }, [query]);

  const load = async () => {
    try {
      setLoading(true);
      setErr("");
      const data = await apiGet<Contact[]>("/api/Contacts");
      setItems(Array.isArray(data) ? data : []);
    } catch (e: any) {
      setErr(e?.message ?? String(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id: number) => {
    if (!confirm("¿Eliminar contacto?")) return;
    await apiDelete(`/api/Contacts/${id}`);
    await load();
  };

  const onToggleFav = async (c: Contact) => {
    await apiPut(`/api/Contacts/${c.id}`, { ...c, id: c.id, favorito: !c.favorito });
    await load();
  };

  // 🧮 Filtrado en memoria
  const filtered = useMemo(() => {
    if (!debounced) return items;
    return items.filter((c) => {
      const hay = [
        c.nombre, c.apellido, c.telefono,
        c.email ?? "", c.direccion ?? ""
      ].join(" ").toLowerCase();
      return hay.includes(debounced);
    });
  }, [items, debounced]);

  return (
    <main>
      <div className="panel" style={{ position: "relative" }}>
        {/* 🔝 Barra superior con botón (derecha) */}
        <div className="actions" style={{ justifyContent: "flex-end", alignItems: "center", gap: 12 }}>
          <span style={{ color: "var(--muted)" }}>
            {user?.username ? `Conectado: ${user.username}` : ""}
          </span>
          <button className="btn" onClick={logout} aria-label="Cerrar sesión">
            Cerrar sesión
          </button>
        </div>

        {/* Saludo */}
        <h1 className="m0">Bienvenido, {user?.username ?? "user"}</h1>
        <p className="mt12" style={{ color: "var(--muted)" }}>
          Esta es tu agenda personal de contactos.
        </p>
        <hr className="mt12 mb12" />

        {/* Barra superior: búsqueda + acciones */}
        <div className="actions" style={{ justifyContent: "space-between", alignItems: "end", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <label className="m0">Buscar</label>
            <div className="actions mt12" style={{ gap: 8 }}>
              <input
                className="input"
                placeholder="Nombre, teléfono, email o dirección…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button className="btn" type="button" onClick={() => setQuery("")}>
                  Limpiar
                </button>
              )}
            </div>
            {!loading && (
              <p className="mt12" style={{ color: "var(--muted)" }}>
                {filtered.length} resultado{filtered.length === 1 ? "" : "s"}
              </p>
            )}
          </div>

          <Link to="/nuevo" className="btn btn-primary">+ Nuevo</Link>
        </div>

        {loading && <p className="mt12">Cargando...</p>}
        {err && <p className="mt12" style={{ color: "crimson" }}>{err}</p>}

        {!loading && items.length === 0 && (
          <div className="empty">
            <p className="mb12">No hay contactos aún.</p>
            <Link to="/nuevo" className="btn btn-primary">Crear mi primer contacto</Link>
          </div>
        )}

        {!loading && items.length > 0 && filtered.length === 0 && (
          <div className="empty">
            <p className="mb12">No se encontraron contactos para “{query}”.</p>
          </div>
        )}

        {!loading && filtered.length > 0 && (
          <div style={{ overflowX: "auto" }} className="mt12">
            <table className="table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Teléfono</th>
                  <th>Dirección</th>
                  <th>Favorito</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td>{c.nombre} {c.apellido}</td>
                    <td>{c.email ?? "-"}</td>
                    <td>{c.telefono ?? "-"}</td>
                    <td>{c.direccion ?? "-"}</td>
                    <td>
                      <button className="btn" onClick={() => onToggleFav(c)}>
                        {c.favorito ? "★ Quitar" : "☆ Marcar"}
                      </button>
                    </td>
                    <td className="actions">
                      <Link to={`/editar/${c.id}`} className="btn">Editar</Link>
                      <button className="btn" onClick={() => onDelete(c.id)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
