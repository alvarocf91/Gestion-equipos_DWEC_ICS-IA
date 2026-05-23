import Link from "next/link";
import { redirect } from "next/navigation";
import { connectMongo } from "@/lib/mongodb";
import Informe from "@/models/Informe";
import { getConnection } from "@/lib/db";

async function actualizarInforme(formData) {
  "use server";

  let destino = "/informes";

  try {
    const id = formData.get("id");
    const id_jugador_mysql = Number(formData.get("id_jugador_mysql"));
    const tipo = formData.get("tipo");
    const descripcion = formData.get("descripcion");
    const gravedad = formData.get("gravedad");
    const estado = formData.get("estado");

    if (!id || !id_jugador_mysql || !tipo || !descripcion || !gravedad || !estado) {
      destino = `/informes/editar/${id}?error=Datos inválidos`;
    } else {
      await connectMongo();

      await Informe.findByIdAndUpdate(id, {
        id_jugador_mysql,
        tipo,
        descripcion,
        gravedad,
        estado,
        metadatos: {
          zona: formData.get("zona"),
          dias_baja: Number(formData.get("dias_baja")),
          tratamiento: formData.get("tratamiento"),
        },
      });

      destino = "/informes?ok=Informe actualizado correctamente";
    }
  } catch (error) {
    destino = "/informes?error=No se pudo actualizar el informe";
  }

  redirect(destino);
}

export default async function EditarInformePage({ params, searchParams }) {
  const { id } = await params;
  const query = await searchParams;

  await connectMongo();

  const informe = await Informe.findById(id).lean();

  if (!informe) {
    return <h1>Informe no encontrado</h1>;
  }

  const connection = await getConnection();

  const [jugadores] = await connection.query(
    `SELECT jugadores.*, equipos.nombre AS nombre_equipo
     FROM jugadores
     INNER JOIN equipos ON jugadores.id_equipo = equipos.id
     ORDER BY jugadores.nombre`
  );

  await connection.end();

  return (
    <main>
      <h1>Editar informe</h1>

      {query?.error && <p>{query.error}</p>}

      <p>
        <Link href="/informes">Volver</Link>
      </p>

      <form action={actualizarInforme}>
        <input type="hidden" name="id" value={informe._id.toString()} />

        <select name="id_jugador_mysql" defaultValue={informe.id_jugador_mysql} required>
          {jugadores.map((jugador) => (
            <option key={jugador.id} value={jugador.id}>
              {jugador.nombre} - {jugador.nombre_equipo}
            </option>
          ))}
        </select>
        <br />

        <input name="tipo" defaultValue={informe.tipo} required />
        <br />

        <textarea name="descripcion" defaultValue={informe.descripcion} required />
        <br />

        <select name="gravedad" defaultValue={informe.gravedad} required>
          <option value="Leve">Leve</option>
          <option value="Media">Media</option>
          <option value="Grave">Grave</option>
        </select>
        <br />

        <select name="estado" defaultValue={informe.estado} required>
          <option value="Abierto">Abierto</option>
          <option value="En proceso">En proceso</option>
          <option value="Cerrado">Cerrado</option>
        </select>
        <br />

        <h2>Metadatos flexibles</h2>

        <input name="zona" defaultValue={informe.metadatos?.zona || ""} />
        <br />

        <input
          name="dias_baja"
          type="number"
          min="0"
          defaultValue={informe.metadatos?.dias_baja || 0}
        />
        <br />

        <input name="tratamiento" defaultValue={informe.metadatos?.tratamiento || ""} />
        <br />

        <button type="submit">Actualizar informe</button>
      </form>
    </main>
  );
}