import { getConnection } from "@/lib/db";
import { guardarImagen } from "@/lib/upload";
import { redirect } from "next/navigation";
import Link from "next/link";

async function actualizarEquipo(formData) {
  "use server";

  let destino = "/equipos";

  try {
    const id = formData.get("id");
    const nombre = formData.get("nombre");
    const ciudad = formData.get("ciudad");
    const estadio = formData.get("estadio");
    const presupuesto = Number(formData.get("presupuesto"));
    const escudoActual = formData.get("escudo_actual");

    let escudo = await guardarImagen(formData.get("escudo"), "equipos");

    if (!escudo) {
      escudo = escudoActual;
    }

    if (!id || !nombre || !ciudad || !estadio || presupuesto < 0) {
      destino = `/equipos/editar/${id}?error=Datos inválidos`;
    } else {
      const connection = await getConnection();

      await connection.query(
        `UPDATE equipos
         SET nombre = ?, ciudad = ?, estadio = ?, presupuesto = ?, escudo = ?
         WHERE id = ?`,
        [nombre, ciudad, estadio, presupuesto, escudo, id]
      );

      await connection.end();

      destino = "/equipos?ok=Equipo actualizado correctamente";
    }
  } catch (error) {
    destino = "/equipos?error=No se pudo actualizar el equipo";
  }

  redirect(destino);
}

export default async function EditarEquipoPage({ params, searchParams }) {
  const { id } = await params;
  const query = await searchParams;

  const connection = await getConnection();
  const [equipos] = await connection.query("SELECT * FROM equipos WHERE id = ?", [id]);
  await connection.end();

  if (equipos.length === 0) {
    return <h1>Equipo no encontrado</h1>;
  }

  const equipo = equipos[0];

  return (
    <main>
      <h1 className="page-title">Editar equipo</h1>

      {query?.error && <p className="message-error">{query.error}</p>}

      <p>
        <Link href="/equipos" className="btn btn-secondary">Volver</Link>
      </p>

      {equipo.escudo && (
        <img src={equipo.escudo} alt={equipo.nombre} width="120" />
      )}

      <form action={actualizarEquipo}>
        <input type="hidden" name="id" value={equipo.id} />
        <input type="hidden" name="escudo_actual" value={equipo.escudo || ""} />

        <input name="nombre" defaultValue={equipo.nombre} required />
        <br />

        <input name="ciudad" defaultValue={equipo.ciudad} required />
        <br />

        <input name="estadio" defaultValue={equipo.estadio} required />
        <br />

        <input
          name="presupuesto"
          type="number"
          min="0"
          defaultValue={equipo.presupuesto}
          required
        />
        <br />

        <label>Nuevo escudo:</label>
        <br />
        <input name="escudo" type="file" accept="image/*" />
        <br />

        <button type="submit">Actualizar</button>
      </form>
    </main>
  );
}