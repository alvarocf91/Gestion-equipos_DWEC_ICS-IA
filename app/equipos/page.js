import { getConnection } from "@/lib/db";
import Link from "next/link";
import { redirect } from "next/navigation";
import DeleteButton from "@/components/DeleteButton";

async function borrarEquipo(formData) {
  "use server";

  try {
    const id = formData.get("id");

    const connection = await getConnection();
    await connection.query("DELETE FROM equipos WHERE id = ?", [id]);
    await connection.end();
  } catch (error) {
    redirect("/equipos?error=No se pudo borrar el equipo");
  }

  redirect("/equipos?ok=Equipo borrado correctamente");
}

export default async function EquiposPage({ searchParams }) {
  const params = await searchParams;

  const connection = await getConnection();
  const [equipos] = await connection.query("SELECT * FROM equipos ORDER BY id");
  await connection.end();

  return (
    <main>
      <h1 className="page-title">Equipos</h1>
      <p className="subtitle">Gestiona los clubes registrados en el sistema.</p>

      {params?.ok && <p className="message-ok">{params.ok}</p>}
      {params?.error && <p className="message-error">{params.error}</p>}

      <div className="actions">
        <Link href="/" className="btn btn-secondary">
          Volver al panel
        </Link>

        <Link href="/equipos/nuevo" className="btn">
          Crear nuevo equipo
        </Link>
      </div>

      <section className="list-grid">
        {equipos.map((equipo) => (
          <article className="item-card" key={equipo.id}>
            {equipo.escudo && (
              <img src={equipo.escudo} alt={equipo.nombre} width="90" />
            )}

            <h2>{equipo.nombre}</h2>

            <p><strong>Ciudad:</strong> {equipo.ciudad}</p>
            <p><strong>Estadio:</strong> {equipo.estadio}</p>
            <p><strong>Presupuesto:</strong> {equipo.presupuesto} €</p>

            <div className="actions">
              <Link href={`/equipos/${equipo.id}`} className="btn btn-secondary">
                Ver ficha
              </Link>

              <Link href={`/equipos/editar/${equipo.id}`} className="btn">
                Editar
              </Link>
            </div>

            <form action={borrarEquipo}>
              <input type="hidden" name="id" value={equipo.id} />
              <DeleteButton texto="Borrar equipo" />
            </form>
          </article>
        ))}
      </section>
    </main>
  );
}