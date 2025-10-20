import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setErr("");
      setLoading(true);
      await login(usernameOrEmail.trim(), password); // login 1 sola vez
      nav("/", { replace: true });                   // ir a la agenda (ruta del router)
    } catch (e: any) {
      console.error("Error login:", e);
      setErr(e?.message ?? "Error de autenticación");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div className="panel" style={{ maxWidth: 420, margin: "60px auto" }}>
        <h1 className="m0">Iniciar sesión</h1>
        {err && <p className="mt12" style={{ color: "crimson" }}>{err}</p>}

        {/* FORM: solo maneja el login */}
        <form onSubmit={onSubmit} className="mt12">
          <div className="mt12">
            <label>Usuario o email</label>
            <input
              className="input"
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
              placeholder="Usuario o email"
              autoComplete="username"
              required
              disabled={loading}
            />
          </div>

          <div className="mt12">
            <label>Contraseña</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
              disabled={loading}
            />
          </div>

          <div className="actions mt12">
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </div>
        </form>

        {/* NAVEGACIÓN: fuera del form para no interferir */}
        <div className="mt12">
          <Link to="/register" className="btn" aria-label="Ir a crear cuenta">
            Crear cuenta
          </Link>
        </div>
      </div>
    </main>
  );
}
