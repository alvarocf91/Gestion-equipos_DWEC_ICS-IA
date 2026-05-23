import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function guardarImagen(file, carpeta) {
  if (!file || file.size === 0) {
    return "";
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const nombreLimpio = file.name.replaceAll(" ", "-");
  const nombreArchivo = `${Date.now()}-${nombreLimpio}`;

  const rutaCarpeta = path.join(process.cwd(), "public", "uploads", carpeta);
  await mkdir(rutaCarpeta, { recursive: true });

  const rutaFinal = path.join(rutaCarpeta, nombreArchivo);
  await writeFile(rutaFinal, buffer);

  return `/uploads/${carpeta}/${nombreArchivo}`;
}