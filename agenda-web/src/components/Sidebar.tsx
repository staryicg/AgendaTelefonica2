// src/components/Sidebar.tsx
import { NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function classActive(isActive: boolean) {
  return isActive ? "active" : "";
}

// Acepta string | null | undefined para evitar el error TS(2345)
function initialsFromEmail(email?: string | null, username?: string | null) {
  if (email && email.length > 0) return email[0].toUpperCase();
  if (username && username.length > 0) return username[0].toUpperCase();
  return "U";
}

export default function Sidebar() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    alert("Sesión cerrada correctamente ✅");
    logout();
  };

  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="brand">Agenda UEB</span>
      </div>

      {/* Menú principal */}
      <nav>
        <NavLink to="/" end className={({ isActive }) => classActive(isActive)}>
          Mi Agenda
        </NavLink>
        <NavLink to="/nuevo" className={({ isActive }) => classActive(isActive)}>
          Nuevo contacto
        </NavLink>
      </nav>

      {/* Área de usuario */}
      {user && (
        <div style={{ marginTop: 18 }}>
          {/* Badge con inicial y email visible (username en tooltip) */}
          <div
            className="badge"
            style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            title={user.username || ""}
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
              {initialsFromEmail(user.email, user.username)}
            </span>
            {user.email || "usuario@mail.com"}
          </div>

          {/* Botón Cerrar sesión con misma estética que los links del menú */}
          <div className="mt12">
            <button
              type="button"
              className="sidebar-item"
              onClick={handleLogout}
            >
              <svg
                className="sidebar-item__icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                {/* Puerta + flecha de salida */}
                <path d="M5 3h9a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10 12h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M17 9l3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Cerrar sesión
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
