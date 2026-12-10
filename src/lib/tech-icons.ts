import techIcons from "../assets/tech-icons.json";

/**
 * Fondo de las etiquetas de habilidad en cada modo: deben coincidir con `--color-surface`
 * de `src/styles/global.css` (oscuro: feature 015; claro: feature 016).
 */
const surfaces = { dark: "#35373c", light: "#ffffff" } as const;

/** Contraste mínimo para gráficos (WCAG 1.4.11). */
const minGraphicContrast = 3;

interface RawIcon {
  title: string;
  hex: string;
  path: string;
}

export interface TechIcon {
  path: string;
  /**
   * Color en modo oscuro y claro: el de la marca si contrasta lo suficiente con la superficie;
   * si no, el mismo tono aclarado (modo oscuro) u oscurecido (modo claro) hasta llegar a 3:1.
   */
  colorDark: string;
  colorLight: string;
}

const icons = Object.fromEntries(
  Object.entries(techIcons).filter(([slug]) => !slug.startsWith("_")),
) as Record<string, RawIcon>;

function luminance(hex: string): number {
  const channels = [1, 3, 5].map(
    (i) => parseInt(hex.slice(i, i + 2), 16) / 255,
  );
  const [r = 0, g = 0, b = 0] = channels.map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((hi ?? 0) + 0.05) / ((lo ?? 0) + 0.05);
}

/** Mezcla `hex` con `toward` (blanco o negro) en la proporción `amount` (0–1). */
function mix(hex: string, toward: string, amount: number): string {
  const channel = (color: string, i: number) =>
    parseInt(color.slice(i, i + 2), 16);
  return (
    "#" +
    [1, 3, 5]
      .map((i) =>
        Math.round(
          channel(hex, i) + (channel(toward, i) - channel(hex, i)) * amount,
        ),
      )
      .map((value) => value.toString(16).padStart(2, "0"))
      .join("")
  );
}

/** Color de marca, o el mismo tono ajustado lo mínimo necesario para alcanzar 3:1. */
function colorFor(hex: string, surface: string, toward: string): string {
  for (let step = 0; step <= 20; step++) {
    const candidate = mix(hex, toward, step / 20);
    if (contrast(candidate, surface) >= minGraphicContrast) return candidate;
  }
  return "currentColor";
}

/** ¿Existe un logo con este slug? */
export function hasTechIcon(slug: string): boolean {
  return slug in icons;
}

/** Devuelve el trazado y los colores por modo del logo `slug`. */
export function getTechIcon(slug: string): TechIcon | undefined {
  const icon = icons[slug];
  if (!icon) return undefined;
  return {
    path: icon.path,
    colorDark: colorFor(icon.hex, surfaces.dark, "#ffffff"),
    colorLight: colorFor(icon.hex, surfaces.light, "#000000"),
  };
}
