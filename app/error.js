"use client";

import Link from "next/link";

export default function Error({ error, reset }) {
  return (
    <main>
      <h1>Ha ocurrido un error</h1>
      <p>{error.message}</p>

      <button onClick={() => reset()}>
        Intentar de nuevo
      </button>

      <p>
        <Link href="/">Volver al dashboard</Link>
      </p>
    </main>
  );
}