import { getConnection } from "@/lib/db";
import { guardarImagen } from "@/lib/upload";
import { redirect } from "next/navigation";
import Link from "next/link";

async function crearEquipo(formData) {
  "use server";

  let destino = "/equipos";

  try {
    const nombre = formData.get("nombre");
    const ciudad = formData.get("ciudad");
    const estadio = formData.get("estadio");
    const presupuesto = Number(formData.get("presupuesto"));
    const escudo = await guardarImagen(formData.get("escudo"), "equipos");

    if (!nombre || !ciudad || !estadio || presupuesto < 0) {
      destino = "/equipos/nuevo?error=Datos inválidos";
    } else {
      const connection = await getConnection();

      await connection.query(
        "INSERT INTO equipos (nombre, ciudad, estadio, presupuesto, escudo) VALUES (?, ?, ?, ?, ?)",
        [nombre, ciudad, estadio, presupuesto, escudo]
      );

      await connection.end();

      destino = "/equipos?ok=Equipo creado correctamente";
    }
  } catch (error) {
    destino = "/equipos/nuevo?error=No se pudo crear el equipo";
  }

  redirect(destino);
}

export default async function NuevoEquipoPage({ searchParams }) {
  const params = await searchParams;

  return (
    <main>
      <h1 className="page-title">Nuevo equipo</h1>

      {params?.error && <p className="message-error">{params.error}</p>}

      <p>
        <Link href="/equipos" className="btn btn-secondary">Volver</Link>
      </p>

      <form action={crearEquipo}>
        <input name="nombre" placeholder="Nombre" required />
        <br />

        <input name="ciudad" placeholder="Ciudad" required />
        <br />

        <input name="estadio" placeholder="Estadio" required />
        <br />

        <input name="presupuesto" type="number" min="0" placeholder="Presupuesto" required />
        <br />

        <label>Escudo del equipo:</label>
        <br />
        <input name="escudo" type="file" accept="image/*" />
        <br />

        <button type="submit">Guardar</button>
      </form>
    </main>
  );
}