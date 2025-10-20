import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiGet, apiPost, apiPut } from "../api/http";
import type { Contact } from "../types";

const empty: Contact = {
  id: 0,
  nombre: "",
  apellido: "",
  telefono: "",
  email: "",
  direccion: "",
  favorito: false,
  userId: null,
};

export default function ContactForm() {
  const { id } = useParams();
  const editing = !!id;
  const [form, setForm] = useState<Contact>(empty);
  const [err, setErr] = useState<string>("");
  const nav = useNavigate();

  useEffect(() => {
    if (editing) {
      apiGet<Contact>(`/api/Contacts/${id}`)
        .then((d) => setForm(d))
        .catch((e: any) => setErr(e?.message ?? String(e)));
    } else {
      setForm(empty);
    }
  }, [editing, id]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onCheck = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, favorito: e.target.checked });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setErr("");
      if (editing) {
        await apiPut(`/api/Contacts/${id}`, { ...form, id: Number(id) });
      } else {
        const body: any = { ...form };
        delete body.id; // no enviar id en POST
        await apiPost<Contact>("/api/Contacts", body);
      }
      nav("/");
    } catch (e: any) {
      setErr(e?.message ?? String(e));
    }
  };

  return (
    <main>
      <div className="panel">
        <h1 className="m0">{editing ? "Editar" : "Nuevo"} contacto</h1>
        {err && <p className="mt12" style={{ color: "crimson" }}>{err}</p>}

        <form onSubmit={onSubmit} className="mt12">
          <div className="row">
            <div>
              <label>Nombre</label>
              <input className="input" name="nombre" value={form.nombre} onChange={onChange} required />
            </div>
            <div>
              <label>Apellido</label>
              <input className="input" name="apellido" value={form.apellido} onChange={onChange} required />
            </div>
            <div>
              <label>Teléfono</label>
              <input className="input" name="telefono" value={form.telefono} onChange={onChange} required />
            </div>
            <div>
              <label>Email</label>
              <input className="input" name="email" value={form.email ?? ""} onChange={onChange} />
            </div>
            <div>
              <label>Dirección</label>
              <input className="input" name="direccion" value={form.direccion ?? ""} onChange={onChange} />
            </div>
            <div>
              <label>Usuario (opcional)</label>
              <input
                className="input"
                name="userId"
                value={form.userId ?? ""}
                onChange={(e) => {
                  const v = e.target.value.trim();
                  const n = v === "" ? null : Number(v);
                  setForm({ ...form, userId: Number.isNaN(n as number) ? null : n });
                }}
              />
            </div>
          </div>

          <div className="mt12">
            <label className="actions">
              <input type="checkbox" checked={!!form.favorito} onChange={onCheck} />
              <span>Marcar como favorito</span>
            </label>
          </div>

          <div className="actions mt12">
            <button className="btn btn-primary" type="submit">
              {editing ? "Guardar cambios" : "Guardar"}
            </button>
            <button className="btn" type="button" onClick={() => nav(-1)}>Cancelar</button>
          </div>
        </form>
      </div>
    </main>
  );
}
