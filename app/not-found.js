import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>404 - Página no encontrada</h1>
      <p>La página o recurso que buscas no existe.</p>
      <Link href="/">Volver al dashboard</Link>
    </main>
  );
}