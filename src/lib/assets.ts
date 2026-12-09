import type { ImageMetadata } from "astro";

/** Todas las imágenes de `src/assets/`, indexadas por ruta (`/src/assets/archivo.ext`). */
const images = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/*.{jpeg,jpg,png,webp,avif}",
);

/**
 * Carga una imagen de `src/assets/` a partir de su nombre de archivo.
 * Rompe el build con un mensaje claro (archivo + campo) si no existe.
 */
export async function loadAsset(
  fileName: string,
  source: string,
): Promise<ImageMetadata> {
  const loader = images[`/src/assets/${fileName}`];
  if (!loader) {
    throw new Error(
      `${source}: la imagen "${fileName}" no existe en src/assets/ (formatos admitidos: jpeg, jpg, png, webp, avif).`,
    );
  }
  return (await loader()).default;
}
