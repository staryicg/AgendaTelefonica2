import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function classActive(isActive: boolean) {
  return isActive ? "active" : "";
}

function initials(name?: string) {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  const [a, b] = [parts[0]?.[0], parts[1]?.[0]];
  return (a || "U") + (b || "");
}

export default function Sidebar() {
  const { user, token, logout } = useAuth();

  const handleLogout = () => {
    // muestra el mensaje ANTES de redirigir
    alert("Sesión cerrada correctamente ✅");
    logout();
  };

  return (
    <aside className="sidebar">
      <div className="logo"><span className="brand">Agenda UEB</span></div>

      {token ? (
        <>
          <nav>
            <NavLink to="/" end className={({ isActive }) => classActive(isActive)}>
              Mi Agenda
            </NavLink>
            <NavLink to="/nuevo" className={({ isActive }) => classActive(isActive)}>
              Nuevo contacto
            </NavLink>
          </nav>

          <div style={{ marginTop: 18 }}>
            <div
              className="badge"
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
              title={user?.email || ""}
            >
              <span
                aria-hidden
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 999,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--white)",
                  color: "var(--brand)",
                  fontWeight: 800,
                }}
              >
                {initials(user?.username)}
              </span>
              {user?.username ?? "Usuario"}
            </div>

            <div className="mt12">
              <button className="btn" onClick={handleLogout}>Cerrar sesión</button>
            </div>
          </div>
        </>
      ) : (
        <>
          <nav>
            <NavLink to="/login" className={({ isActive }) => classActive(isActive)}>Iniciar sesión</NavLink>
            <NavLink to="/register" className={({ isActive }) => classActive(isActive)}>Crear cuenta</NavLink>
          </nav>
        </>
      )}
    </aside>
  );
}
