import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Gestión de Equipos de Fútbol",
  description: "Proyecto final full-stack con MySQL y MongoDB",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <header className="navbar">
          <Link href="/" className="logo-box">
            ⚽ Cadenas Asturfutbol
          </Link>

          <nav className="nav-links">
            <Link href="/">Panel</Link>
            <Link href="/equipos">Equipos</Link>
            <Link href="/jugadores">Jugadores</Link>
            <Link href="/informes">Informes</Link>
          </nav>
        </header>

        <div className="container">{children}</div>
      </body>
    </html>
  );
}