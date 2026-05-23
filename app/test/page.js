import { getConnection } from "@/lib/db";

export default async function TestPage() {
  try {
    const connection = await getConnection();
    const [rows] = await connection.query("SELECT * FROM equipos");
    await connection.end();

    return (
      <div>
        <h1>Conexión correcta a MySQL</h1>
        <pre>{JSON.stringify(rows, null, 2)}</pre>
      </div>
    );
  } catch (error) {
    return (
      <div>
        <h1>Error de conexión</h1>
        <p>{error.message}</p>
      </div>
    );
  }
}