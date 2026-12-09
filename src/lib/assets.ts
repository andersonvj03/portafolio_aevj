import type { ImageMetadata } from "astro";

/** Todas las imágenes de `src/assets/` (incluidas subcarpetas), indexadas por ruta (`/src/assets/...`). */
const images = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/**/*.{jpeg,jpg,png,webp,avif}",
);

/** Ancho máximo recomendado de un original en `src/assets/` (en píxeles). */
export const maxSourceWidth = 2000;

/**
 * Avisa en consola (sin romper el build) si un original es más ancho de lo necesario:
 * Astro lo redimensiona, pero ocupa espacio en el repositorio y alarga el build.
 */
export function warnIfOversized(image: ImageMetadata, source: string): void {
  if (image.width > maxSourceWidth) {
    console.warn(
      `[imágenes] ${source}: el original mide ${image.width}px de ancho; reduce a ${maxSourceWidth}px o menos.`,
    );
  }
}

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
  const image = (await loader()).default;
  warnIfOversized(image, source);
  return image;
}
