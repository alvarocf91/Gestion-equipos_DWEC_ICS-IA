import { getConnection } from "@/lib/db";
import { connectMongo } from "@/lib/mongodb";
import Informe from "@/models/Informe";
import Link from "next/link";

export default async function HomePage() {
  const connection = await getConnection();

  const [[equipos]] = await connection.query("SELECT COUNT(*) AS total FROM equipos");
  const [[jugadores]] = await connection.query("SELECT COUNT(*) AS total FROM jugadores");
  const [[partidos]] = await connection.query("SELECT COUNT(*) AS total FROM partidos");
  const [[delanteros]] = await connection.query(
    "SELECT COUNT(*) AS total FROM jugadores WHERE posicion = 'Delantero'"
  );

  await connection.end();

  await connectMongo();

  const informesAbiertos = await Informe.countDocuments({ estado: "Abierto" });
  const informesGraves = await Informe.countDocuments({ gravedad: "Grave" });

  return (
    <main>
      <h1 className="page-title">Panel del Sistema</h1>
      <p className="subtitle">
        Bienvenido al gestor de equipos de fútbol, jugadores e informes técnicos.
      </p>

      <section className="dashboard-grid">
        <div className="card">
          <div className="card-label">Clubes registrados</div>
          <div className="card-number">{equipos.total}</div>
        </div>

        <div className="card">
          <div className="card-label">Plantilla</div>
          <div className="card-number">{jugadores.total}</div>
          <div className="card-help">Jugadores registrados</div>
        </div>

        <div className="card">
          <div className="card-label">Partidos</div>
          <div className="card-number">{partidos.total}</div>
        </div>

        <div className="card">
          <div className="card-label">Informes abiertos</div>
          <div className="card-number">{informesAbiertos}</div>
        </div>
      </section>

      <h2 className="section-title">Detalles del sistema</h2>

      <section className="dashboard-grid">
        <div className="card">
          <div className="card-label">Delanteros registrados</div>
          <div className="card-number">{delanteros.total}</div>
        </div>

        <div className="card">
          <div className="card-label">Informes graves</div>
          <div className="card-number">{informesGraves}</div>
        </div>
      </section>

      <h2 className="section-title">Accesos rápidos</h2>

      <div className="actions">
        <Link href="/equipos" className="btn">
          Ver equipos
        </Link>

        <Link href="/jugadores" className="btn">
          Ver jugadores
        </Link>

        <Link href="/informes" className="btn">
          Ver informes
        </Link>

        <Link href="/jugadores/nuevo" className="btn btn-secondary">
          Nuevo jugador
        </Link>
      </div>
    </main>
  );
}