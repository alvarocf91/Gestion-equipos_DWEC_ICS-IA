import { getConnection } from "@/lib/db";
import { guardarImagen } from "@/lib/upload";
import { redirect } from "next/navigation";
import Link from "next/link";

async function crearJugador(formData) {
  "use server";

  let destino = "/jugadores";

  try {
    const id_equipo = Number(formData.get("id_equipo"));
    const nombre = formData.get("nombre");
    const posicion = formData.get("posicion");
    const dorsal = Number(formData.get("dorsal"));
    const edad = Number(formData.get("edad"));
    const nacionalidad = formData.get("nacionalidad");
    const valor_mercado = Number(formData.get("valor_mercado"));
    const foto = await guardarImagen(formData.get("foto"), "jugadores");

    if (!id_equipo || !nombre || !posicion || dorsal < 1 || dorsal > 99 || edad < 15 || edad > 50) {
      destino = "/jugadores/nuevo?error=Datos inválidos";
    } else {
      const connection = await getConnection();

      await connection.query(
        `INSERT INTO jugadores
        (id_equipo, nombre, posicion, dorsal, edad, nacionalidad, valor_mercado, foto)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [id_equipo, nombre, posicion, dorsal, edad, nacionalidad, valor_mercado, foto]
      );

      await connection.end();

      destino = "/jugadores?ok=Jugador creado correctamente";
    }
  } catch (error) {
    destino = "/jugadores/nuevo?error=No se pudo crear el jugador";
  }

  redirect(destino);
}

export default async function NuevoJugadorPage({ searchParams }) {
  const params = await searchParams;

  const connection = await getConnection();
  const [equipos] = await connection.query("SELECT * FROM equipos ORDER BY nombre");
  await connection.end();

  return (
    <main>
      <h1 className="page-title">Nuevo jugador</h1>

      {params?.error && <p className="message-error">{params.error}</p>}

      <p>
        <Link href="/jugadores" className="btn btn-secondary">Volver</Link>
      </p>

      <form action={crearJugador}>
        <select name="id_equipo" required>
          <option value="">Selecciona equipo</option>
          {equipos.map((equipo) => (
            <option key={equipo.id} value={equipo.id}>
              {equipo.nombre}
            </option>
          ))}
        </select>
        <br />

        <input name="nombre" placeholder="Nombre" required />
        <br />

        <select name="posicion" required>
          <option value="">Selecciona posición</option>
          <option value="Portero">Portero</option>
          <option value="Defensa">Defensa</option>
          <option value="Centrocampista">Centrocampista</option>
          <option value="Delantero">Delantero</option>
        </select>
        <br />

        <input name="dorsal" type="number" min="1" max="99" placeholder="Dorsal" required />
        <br />

        <input name="edad" type="number" min="15" max="50" placeholder="Edad" required />
        <br />

        <input name="nacionalidad" placeholder="Nacionalidad" required />
        <br />

        <input name="valor_mercado" type="number" min="0" placeholder="Valor de mercado" />
        <br />

        <label>Foto del jugador:</label>
        <br />
        <input name="foto" type="file" accept="image/*" />
        <br />

        <button type="submit">Guardar</button>
      </form>
    </main>
  );
}