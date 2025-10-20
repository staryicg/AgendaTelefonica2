export default function Placeholder({ title = "Pendiente" }: { title?: string }) {
  return (
    <section>
      <h1 style={{ margin: 0 }}>{title}</h1>
      <p style={{ marginTop: 8 }}>Esta vista se reemplazará en la siguiente fase.</p>
    </section>
  );
}
