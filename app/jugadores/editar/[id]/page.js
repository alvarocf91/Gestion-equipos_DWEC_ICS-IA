import { getConnection } from "@/lib/db";
import { guardarImagen } from "@/lib/upload";
import { redirect } from "next/navigation";
import Link from "next/link";

async function actualizarJugador(formData) {
  "use server";

  let destino = "/jugadores";

  try {
    const id = formData.get("id");
    const id_equipo = Number(formData.get("id_equipo"));
    const nombre = formData.get("nombre");
    const posicion = formData.get("posicion");
    const dorsal = Number(formData.get("dorsal"));
    const edad = Number(formData.get("edad"));
    const nacionalidad = formData.get("nacionalidad");
    const valor_mercado = Number(formData.get("valor_mercado"));
    const fotoActual = formData.get("foto_actual");

    let foto = await guardarImagen(formData.get("foto"), "jugadores");

    if (!foto) {
      foto = fotoActual;
    }

    if (
      !id ||
      !id_equipo ||
      !nombre ||
      !posicion ||
      dorsal < 1 ||
      dorsal > 99 ||
      edad < 15 ||
      edad > 50
    ) {
      destino = `/jugadores/editar/${id}?error=Datos inválidos`;
    } else {
      const connection = await getConnection();

      await connection.query(
        `UPDATE jugadores
         SET id_equipo = ?, nombre = ?, posicion = ?, dorsal = ?, edad = ?,
             nacionalidad = ?, valor_mercado = ?, foto = ?
         WHERE id = ?`,
        [id_equipo, nombre, posicion, dorsal, edad, nacionalidad, valor_mercado, foto, id]
      );

      await connection.end();

      destino = "/jugadores?ok=Jugador actualizado correctamente";
    }
  } catch (error) {
    destino = "/jugadores?error=No se pudo actualizar el jugador";
  }

  redirect(destino);
}

export default async function EditarJugadorPage({ params, searchParams }) {
  const { id } = await params;
  const query = await searchParams;

  const connection = await getConnection();

  const [jugadores] = await connection.query("SELECT * FROM jugadores WHERE id = ?", [id]);
  const [equipos] = await connection.query("SELECT * FROM equipos ORDER BY nombre");

  await connection.end();

  if (jugadores.length === 0) {
    return <h1>Jugador no encontrado</h1>;
  }

  const jugador = jugadores[0];

  return (
    <main>
      <h1 className="page-title">Editar jugador</h1>

      {query?.error && <p className="message-error">{query.error}</p>}

      <p>
        <Link href="/jugadores" className="btn btn-secondary">
          Volver
        </Link>
      </p>

      {jugador.foto && (
        <img src={jugador.foto} alt={jugador.nombre} width="120" />
      )}

      <form action={actualizarJugador}>
        <input type="hidden" name="id" value={jugador.id} />
        <input type="hidden" name="foto_actual" value={jugador.foto || ""} />

        <select name="id_equipo" defaultValue={jugador.id_equipo} required>
          {equipos.map((equipo) => (
            <option key={equipo.id} value={equipo.id}>
              {equipo.nombre}
            </option>
          ))}
        </select>
        <br />

        <input name="nombre" defaultValue={jugador.nombre} required />
        <br />

        <select name="posicion" defaultValue={jugador.posicion} required>
          <option value="Portero">Portero</option>
          <option value="Defensa">Defensa</option>
          <option value="Centrocampista">Centrocampista</option>
          <option value="Delantero">Delantero</option>
        </select>
        <br />

        <input
          name="dorsal"
          type="number"
          min="1"
          max="99"
          defaultValue={jugador.dorsal}
          required
        />
        <br />

        <input
          name="edad"
          type="number"
          min="15"
          max="50"
          defaultValue={jugador.edad}
          required
        />
        <br />

        <input name="nacionalidad" defaultValue={jugador.nacionalidad} required />
        <br />

        <input
          name="valor_mercado"
          type="number"
          min="0"
          defaultValue={jugador.valor_mercado || 0}
        />
        <br />

        <label>Nueva foto:</label>
        <br />
        <input name="foto" type="file" accept="image/*" />
        <br />

        <button type="submit">Actualizar</button>
      </form>
    </main>
  );
}