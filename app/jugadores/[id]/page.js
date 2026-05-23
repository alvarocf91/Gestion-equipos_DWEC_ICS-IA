import { getConnection } from "@/lib/db";
import Link from "next/link";

export default async function JugadorDetallePage({ params }) {
  const { id } = await params;

  const connection = await getConnection();

  const [jugadores] = await connection.query(
    `SELECT jugadores.*, equipos.nombre AS nombre_equipo, equipos.id AS equipo_id
     FROM jugadores
     INNER JOIN equipos ON jugadores.id_equipo = equipos.id
     WHERE jugadores.id = ?`,
    [id]
  );

  await connection.end();

  if (jugadores.length === 0) {
    return <h1>Jugador no encontrado</h1>;
  }

  const jugador = jugadores[0];

  return (
    <main>
      <h1 className="page-title">{jugador.nombre}</h1>

      <p>
        <Link href="/jugadores" className="btn btn-secondary">Volver a jugadores</Link>
      </p>

      <section className="detail-box">
        {jugador.foto && (
          <img src={jugador.foto} alt={jugador.nombre} width="130" />
        )}

        <p><strong>Posición:</strong> {jugador.posicion}</p>
        <p><strong>Dorsal:</strong> {jugador.dorsal}</p>
        <p><strong>Edad:</strong> {jugador.edad}</p>
        <p><strong>Nacionalidad:</strong> {jugador.nacionalidad}</p>
        <p><strong>Valor de mercado:</strong> {jugador.valor_mercado} €</p>
      </section>

      <h2 className="section-title">Equipo</h2>

      <p>
        <Link href={`/equipos/${jugador.equipo_id}`} className="btn">
          {jugador.nombre_equipo}
        </Link>
      </p>
    </main>
  );
}