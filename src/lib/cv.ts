import { existsSync, statSync } from "node:fs";
import { join } from "node:path";

/** Textos visibles del enlace al CV. */
export const cvLabels = {
  download: "Descargar CV",
  /** Detalle del archivo, p. ej. «(PDF, 55 KB)». */
  details: (sizeKb?: number) => (sizeKb ? `(PDF, ${sizeKb} KB)` : "(PDF)"),
};

export interface CvLink {
  href: string;
  label: string;
  details: string;
  /** `true` si el archivo vive en `public/` (se puede descargar con `download`). */
  local: boolean;
}

/**
 * Resuelve el enlace al CV desde `cvUrl` del perfil.
 * Si es una ruta de `public/`, comprueba que el archivo exista (si no, rompe el build) y
 * calcula su tamaño. `base` es `import.meta.env.BASE_URL`.
 */
export function getCvLink(
  cvUrl: string | undefined,
  base: string,
): CvLink | undefined {
  if (!cvUrl) return undefined;

  if (/^https:\/\//.test(cvUrl)) {
    return {
      href: cvUrl,
      label: cvLabels.download,
      details: cvLabels.details(),
      local: false,
    };
  }

  const file = join(process.cwd(), "public", cvUrl);
  if (!existsSync(file)) {
    throw new Error(
      `src/content/profile.json → cvUrl: el archivo "public/${cvUrl}" no existe.`,
    );
  }
  const sizeKb = Math.round(statSync(file).size / 1024);
  const basePath = base.endsWith("/") ? base : `${base}/`;
  return {
    href: `${basePath}${cvUrl}`,
    label: cvLabels.download,
    details: cvLabels.details(sizeKb),
    local: true,
  };
}
