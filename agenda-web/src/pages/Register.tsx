// src/pages/Register.tsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerApi } from "../api/users";
import { useAuth } from "../auth/AuthContext";

export default function Register() {
  const nav = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setErr("");
      setLoading(true);

      // 1) Crear cuenta (enviamos minúsculas, como espera el backend)
      await registerApi({
        username: username.trim(),
        email: email.trim(),
        password: password,
      });

      // 2) Auto-login (el backend acepta username o email)
      await login(username.trim(), password);

      // 3) Ir a la agenda
      nav("/", { replace: true });
    } catch (e: any) {
      setErr(e?.message ?? "Error al registrar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div className="panel" style={{ maxWidth: 480, margin: "60px auto" }}>
        <h1 className="m0">Crear cuenta</h1>
        {err && <p className="mt12" style={{ color: "crimson" }}>{err}</p>}

        <form onSubmit={onSubmit} className="mt12">
          <div className="mt12">
            <label>Usuario</label>
            <input
              className="input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Tu usuario"
              required
              disabled={loading}
            />
          </div>

          <div className="mt12">
            <label>Email</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@ejemplo.com"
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
              required
              disabled={loading}
            />
          </div>

          <div className="actions mt12">
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Creando..." : "Crear cuenta"}
            </button>
            <Link to="/login" className="btn">Ya tengo cuenta</Link>
          </div>
        </form>
      </div>
    </main>
  );
}
