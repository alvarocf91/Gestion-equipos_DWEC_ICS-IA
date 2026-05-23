import { getConnection } from "@/lib/db";
import Link from "next/link";
import { redirect } from "next/navigation";
import DeleteButton from "@/components/DeleteButton";

async function borrarJugador(formData) {
  "use server";

  try {
    const id = formData.get("id");

    const connection = await getConnection();
    await connection.query("DELETE FROM jugadores WHERE id = ?", [id]);
    await connection.end();
  } catch (error) {
    redirect("/jugadores?error=No se pudo borrar el jugador");
  }

  redirect("/jugadores?ok=Jugador borrado correctamente");
}

export default async function JugadoresPage({ searchParams }) {
  const params = await searchParams;

  const busqueda = params?.busqueda || "";
  const posicion = params?.posicion || "";
  const equipo = params?.equipo || "";

  const connection = await getConnection();

  const [equipos] = await connection.query("SELECT * FROM equipos ORDER BY nombre");

  let sql = `
    SELECT jugadores.*, equipos.nombre AS nombre_equipo
    FROM jugadores
    INNER JOIN equipos ON jugadores.id_equipo = equipos.id
    WHERE 1 = 1
  `;

  const valores = [];

  if (busqueda) {
    sql += " AND jugadores.nombre LIKE ?";
    valores.push(`%${busqueda}%`);
  }

  if (posicion) {
    sql += " AND jugadores.posicion = ?";
    valores.push(posicion);
  }

  if (equipo) {
    sql += " AND jugadores.id_equipo = ?";
    valores.push(equipo);
  }

  sql += " ORDER BY jugadores.id";

  const [jugadores] = await connection.query(sql, valores);

  await connection.end();

  return (
    <main>
      <h1 className="page-title">Jugadores</h1>
      <p className="subtitle">Consulta, filtra y gestiona la plantilla de los equipos.</p>

      {params?.ok && <p className="message-ok">{params.ok}</p>}
      {params?.error && <p className="message-error">{params.error}</p>}

      <div className="actions">
        <Link href="/" className="btn btn-secondary">
          Volver al panel
        </Link>

        <Link href="/jugadores/nuevo" className="btn">
          Crear nuevo jugador
        </Link>
      </div>

      <section className="filters">
        <h2>Filtros de búsqueda</h2>

        <form>
          <input
            name="busqueda"
            placeholder="Buscar por nombre"
            defaultValue={busqueda}
          />

          <select name="posicion" defaultValue={posicion}>
            <option value="">Todas las posiciones</option>
            <option value="Portero">Portero</option>
            <option value="Defensa">Defensa</option>
            <option value="Centrocampista">Centrocampista</option>
            <option value="Delantero">Delantero</option>
          </select>

          <select name="equipo" defaultValue={equipo}>
            <option value="">Todos los equipos</option>
            {equipos.map((eq) => (
              <option key={eq.id} value={eq.id}>
                {eq.nombre}
              </option>
            ))}
          </select>

          <button type="submit">Filtrar</button>

          <Link href="/jugadores" className="btn btn-secondary">
            Limpiar
          </Link>
        </form>
      </section>

      {jugadores.length === 0 ? (
        <p>No hay jugadores con esos filtros.</p>
      ) : (
        <section className="list-grid">
          {jugadores.map((jugador) => (
            <article className="item-card" key={jugador.id}>
              <h2>{jugador.nombre}</h2>

              <p><strong>Equipo:</strong> {jugador.nombre_equipo}</p>
              <p><strong>Posición:</strong> {jugador.posicion}</p>
              <p><strong>Dorsal:</strong> {jugador.dorsal}</p>
              <p><strong>Edad:</strong> {jugador.edad}</p>
              <p><strong>Nacionalidad:</strong> {jugador.nacionalidad}</p>
              <p><strong>Valor:</strong> {jugador.valor_mercado} €</p>

              <div className="actions">
                <Link href={`/jugadores/${jugador.id}`} className="btn btn-secondary">
                  Ver ficha
                </Link>

                <Link href={`/jugadores/editar/${jugador.id}`} className="btn">
                  Editar
                </Link>
              </div>

              <form action={borrarJugador}>
                <input type="hidden" name="id" value={jugador.id} />
                <DeleteButton texto="Borrar jugador" />
              </form>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}