import type { ImageMetadata } from "astro";

/** Todas las imágenes de `src/assets/` (incluidas subcarpetas), indexadas por ruta (`/src/assets/...`). */
const images = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/**/*.{jpeg,jpg,png,webp,avif}",
);

/**
 * Carga una imagen a partir de su ruta relativa a `src/assets/` (p. ej. `profile.webp`
 * o `projects/mi-proyecto.png`).
 * Rompe el build con un mensaje claro (archivo + campo) si no existe.
 */
export async function loadAsset(
  path: string,
  source: string,
): Promise<ImageMetadata> {
  const loader = images[`/src/assets/${path}`];
  if (!loader) {
    throw new Error(
      `${source}: la imagen "src/assets/${path}" no existe (formatos admitidos: jpeg, jpg, png, webp, avif).`,
    );
  }
  return (await loader()).default;
}
