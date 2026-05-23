import Link from "next/link";
import { redirect } from "next/navigation";
import { connectMongo } from "@/lib/mongodb";
import Informe from "@/models/Informe";
import DeleteButton from "@/components/DeleteButton";

async function borrarInforme(formData) {
  "use server";

  try {
    const id = formData.get("id");

    await connectMongo();
    await Informe.findByIdAndDelete(id);
  } catch (error) {
    redirect("/informes?error=No se pudo borrar el informe");
  }

  redirect("/informes?ok=Informe borrado correctamente");
}

export default async function InformesPage({ searchParams }) {
  const params = await searchParams;

  const estado = params?.estado || "";
  const gravedad = params?.gravedad || "";
  const busqueda = params?.busqueda || "";

  await connectMongo();

  const filtro = {};

  if (estado) filtro.estado = estado;
  if (gravedad) filtro.gravedad = gravedad;
  if (busqueda) filtro.descripcion = { $regex: busqueda, $options: "i" };

  const informes = await Informe.find(filtro).sort({ fecha_creacion: -1 }).lean();

  return (
    <main>
      <h1 className="page-title">Informes de jugadores</h1>
      <p className="subtitle">Gestión documental de lesiones, sanciones e informes técnicos.</p>

      {params?.ok && <p className="message-ok">{params.ok}</p>}
      {params?.error && <p className="message-error">{params.error}</p>}

      <div className="actions">
        <Link href="/" className="btn btn-secondary">
          Volver al panel
        </Link>

        <Link href="/informes/nuevo" className="btn">
          Crear nuevo informe
        </Link>
      </div>

      <section className="filters">
        <h2>Filtros de informes</h2>

        <form>
          <input
            name="busqueda"
            placeholder="Buscar en descripción"
            defaultValue={busqueda}
          />

          <select name="estado" defaultValue={estado}>
            <option value="">Todos los estados</option>
            <option value="Abierto">Abierto</option>
            <option value="En proceso">En proceso</option>
            <option value="Cerrado">Cerrado</option>
          </select>

          <select name="gravedad" defaultValue={gravedad}>
            <option value="">Todas las gravedades</option>
            <option value="Leve">Leve</option>
            <option value="Media">Media</option>
            <option value="Grave">Grave</option>
          </select>

          <button type="submit">Filtrar</button>

          <Link href="/informes" className="btn btn-secondary">
            Limpiar
          </Link>
        </form>
      </section>

      {informes.length === 0 ? (
        <p>No hay informes con esos filtros.</p>
      ) : (
        <section className="list-grid">
          {informes.map((informe) => (
            <article className="item-card" key={informe._id.toString()}>
              <h2>{informe.tipo}</h2>

              <p><strong>Jugador ID MySQL:</strong> {informe.id_jugador_mysql}</p>
              <p><strong>Descripción:</strong> {informe.descripcion}</p>
              <p><strong>Gravedad:</strong> {informe.gravedad}</p>
              <p><strong>Estado:</strong> {informe.estado}</p>

              <h3>Metadatos</h3>
              <p><strong>Zona:</strong> {informe.metadatos?.zona || "No indicado"}</p>
              <p><strong>Días de baja:</strong> {informe.metadatos?.dias_baja || 0}</p>
              <p><strong>Tratamiento:</strong> {informe.metadatos?.tratamiento || "No indicado"}</p>

              <div className="actions">
                <Link
                  href={`/informes/editar/${informe._id.toString()}`}
                  className="btn"
                >
                  Editar
                </Link>
              </div>

              <form action={borrarInforme}>
                <input type="hidden" name="id" value={informe._id.toString()} />
                <DeleteButton texto="Borrar informe" />
              </form>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}