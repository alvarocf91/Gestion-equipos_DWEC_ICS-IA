import { getConnection } from "@/lib/db";
import Link from "next/link";

export default async function EquipoDetallePage({ params }) {
  const { id } = await params;

  const connection = await getConnection();

  const [equipos] = await connection.query(
    "SELECT * FROM equipos WHERE id = ?",
    [id]
  );

  const [jugadores] = await connection.query(
    "SELECT * FROM jugadores WHERE id_equipo = ? ORDER BY dorsal",
    [id]
  );

  const [entrenadores] = await connection.query(
    "SELECT * FROM entrenadores WHERE id_equipo = ?",
    [id]
  );

  const [partidos] = await connection.query(
    `SELECT 
      partidos.*,
      local.nombre AS equipo_local,
      visitante.nombre AS equipo_visitante
     FROM partidos
     INNER JOIN equipos AS local ON partidos.id_equipo_local = local.id
     INNER JOIN equipos AS visitante ON partidos.id_equipo_visitante = visitante.id
     WHERE partidos.id_equipo_local = ? OR partidos.id_equipo_visitante = ?
     ORDER BY partidos.fecha DESC`,
    [id, id]
  );

  await connection.end();

  if (equipos.length === 0) {
    return <h1>Equipo no encontrado</h1>;
  }

  const equipo = equipos[0];
  const entrenador = entrenadores[0];

  return (
    <main>
      <h1 className="page-title">{equipo.nombre}</h1>

      <p>
        <Link href="/equipos" className="btn btn-secondary">
          Volver a equipos
        </Link>
      </p>

      <section className="detail-box">
        {equipo.escudo && (
          <img src={equipo.escudo} alt={equipo.nombre} width="130" />
        )}

        <p>
          <strong>Ciudad:</strong> {equipo.ciudad}
        </p>

        <p>
          <strong>Estadio:</strong> {equipo.estadio}
        </p>

        <p>
          <strong>Presupuesto:</strong> {equipo.presupuesto} €
        </p>
      </section>

      {entrenador && (
        <>
          <h2 className="section-title">Entrenador</h2>

          <section className="detail-box">
            <p>
              <strong>Nombre:</strong> {entrenador.nombre}
            </p>

            <p>
              <strong>Experiencia:</strong> {entrenador.experiencia} años
            </p>

            <p>
              <strong>Estilo de juego:</strong> {entrenador.estilo_juego}
            </p>
          </section>
        </>
      )}

      <h2 className="section-title">Jugadores</h2>

      <section className="list-grid">
        {jugadores.length === 0 ? (
          <p>No hay jugadores registrados en este equipo.</p>
        ) : (
          jugadores.map((jugador) => (
            <article className="item-card" key={jugador.id}>
              {jugador.foto && (
                <img src={jugador.foto} alt={jugador.nombre} width="90" />
              )}

              <h2>{jugador.nombre}</h2>

              <p>
                {jugador.dorsal} - {jugador.posicion}
              </p>

              <Link href={`/jugadores/${jugador.id}`} className="btn">
                Ver jugador
              </Link>
            </article>
          ))
        )}
      </section>

      <h2 className="section-title">Partidos del equipo</h2>

      <section className="list-grid">
        {partidos.length === 0 ? (
          <p>No hay partidos registrados para este equipo.</p>
        ) : (
          partidos.map((partido) => (
            <article className="item-card" key={partido.id}>
              <h2>{partido.competicion}</h2>

              <p>
                <strong>Fecha:</strong>{" "}
                {new Date(partido.fecha).toLocaleDateString("es-ES")}
              </p>

              <p>
                <strong>Partido:</strong> {partido.equipo_local} vs{" "}
                {partido.equipo_visitante}
              </p>

              <p>
                <strong>Resultado:</strong> {partido.goles_local} -{" "}
                {partido.goles_visitante}
              </p>
            </article>
          ))
        )}
      </section>
    </main>
  );
}