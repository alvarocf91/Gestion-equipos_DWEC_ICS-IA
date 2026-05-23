import Link from "next/link";
import { redirect } from "next/navigation";
import { connectMongo } from "@/lib/mongodb";
import Informe from "@/models/Informe";
import { getConnection } from "@/lib/db";

async function crearInforme(formData) {
  "use server";

  let destino = "/informes";

  try {
    const id_jugador_mysql = Number(formData.get("id_jugador_mysql"));
    const tipo = formData.get("tipo");
    const descripcion = formData.get("descripcion");
    const gravedad = formData.get("gravedad");
    const estado = formData.get("estado");

    if (!id_jugador_mysql || !tipo || !descripcion || !gravedad || !estado) {
      destino = "/informes/nuevo?error=Datos inválidos";
    } else {
      await connectMongo();

      await Informe.create({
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

      destino = "/informes?ok=Informe creado correctamente";
    }
  } catch (error) {
    destino = "/informes/nuevo?error=No se pudo crear el informe";
  }

  redirect(destino);
}

export default async function NuevoInformePage({ searchParams }) {
  const params = await searchParams;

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
      <h1>Nuevo informe</h1>

      {params?.error && <p>{params.error}</p>}

      <p>
        <Link href="/informes">Volver</Link>
      </p>

      <form action={crearInforme}>
        <select name="id_jugador_mysql" required>
          <option value="">Selecciona jugador</option>
          {jugadores.map((jugador) => (
            <option key={jugador.id} value={jugador.id}>
              {jugador.nombre} - {jugador.nombre_equipo}
            </option>
          ))}
        </select>
        <br />

        <input name="tipo" placeholder="Tipo: Lesión, Técnico, Sanción..." required />
        <br />

        <textarea name="descripcion" placeholder="Descripción" required />
        <br />

        <select name="gravedad" required>
          <option value="">Gravedad</option>
          <option value="Leve">Leve</option>
          <option value="Media">Media</option>
          <option value="Grave">Grave</option>
        </select>
        <br />

        <select name="estado" required>
          <option value="">Estado</option>
          <option value="Abierto">Abierto</option>
          <option value="En proceso">En proceso</option>
          <option value="Cerrado">Cerrado</option>
        </select>
        <br />

        <h2>Metadatos flexibles</h2>

        <input name="zona" placeholder="Zona lesionada" />
        <br />

        <input name="dias_baja" type="number" min="0" placeholder="Días de baja" />
        <br />

        <input name="tratamiento" placeholder="Tratamiento recomendado" />
        <br />

        <button type="submit">Guardar informe</button>
      </form>
    </main>
  );
}