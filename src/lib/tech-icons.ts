import techIcons from "../assets/tech-icons.json";

/**
 * Fondos de las etiquetas en cada modo y colores hacia los que se ajusta un logo.
 * Viven en `tech-icons.json` (datos, no código); las superficies deben coincidir con
 * `--color-surface` de `src/styles/global.css`.
 */
const { _contraste: contrastData } = techIcons;

/** Contraste mínimo para gráficos (WCAG 1.4.11). */
const minGraphicContrast = 3;

interface RawIcon {
  title: string;
  hex: string;
  /** Uno o varios trazados (varios si el logo tiene huecos que dependen de pintarlos por separado). */
  path: string | string[];
  /** Opcional: si el logo no mide 24×24 (Simple Icons). */
  viewBox?: string;
}

/** Logo de un solo color (de `tech-icons.json`): el color se ajusta por modo. */
export interface MonoTechIcon {
  kind: "mono";
  paths: string[];
  viewBox: string;
  /**
   * Color en modo oscuro y claro: el de la marca si contrasta lo suficiente con la superficie;
   * si no, el mismo tono aclarado (modo oscuro) u oscurecido (modo claro) hasta llegar a 3:1.
   */
  colorDark: string;
  colorLight: string;
}

/**
 * Logo de varios colores (archivo SVG en `src/assets/tech-icons/`): conserva sus colores
 * originales. Es decorativo (el nombre visible identifica la tecnología), por lo que no
 * se le exige el 3:1 de WCAG 1.4.11.
 */
export interface MultiTechIcon {
  kind: "multi";
  viewBox: string;
  /** Contenido interior del `<svg>`, ya validado con la lista blanca. */
  markup: string;
}

export type TechIcon = MonoTechIcon | MultiTechIcon;

/** Elementos y atributos permitidos en los SVG de varios colores. */
const allowedElements = new Set([
  "svg",
  "g",
  "path",
  "ellipse",
  "circle",
  "rect",
  "polygon",
  "polyline",
  "line",
]);
const allowedAttributes = new Set([
  "xmlns",
  "viewBox",
  "d",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "fill-rule",
  "clip-rule",
  "transform",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "width",
  "height",
  "points",
  "x1",
  "y1",
  "x2",
  "y2",
  "opacity",
  "fill-opacity",
]);

const svgFiles = import.meta.glob<string>("/src/assets/tech-icons/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

/**
 * Valida un SVG de varios colores contra la lista blanca y devuelve su `viewBox` y su
 * contenido interior. Rompe el build (archivo + motivo) ante cualquier otra cosa:
 * scripts, eventos, enlaces, estilos, texto, etc.
 */
function parseMultiSvg(file: string, source: string): MultiTechIcon {
  const where = file.replace(/^\//, "");
  const tags = [...source.matchAll(/<\/?\s*([a-zA-Z][\w:-]*)/g)].map(
    (m) => m[1] ?? "",
  );
  const badTag = tags.find((tag) => !allowedElements.has(tag));
  if (badTag)
    throw new Error(
      `${where}: el elemento <${badTag}> no está permitido en los logos.`,
    );
  const attributes = [...source.matchAll(/\s([a-zA-Z][\w:-]*)\s*=/g)].map(
    (m) => m[1] ?? "",
  );
  const badAttribute = attributes.find((name) => !allowedAttributes.has(name));
  if (badAttribute) {
    throw new Error(
      `${where}: el atributo "${badAttribute}" no está permitido en los logos.`,
    );
  }
  if (/javascript:|url\(|&#/i.test(source)) {
    throw new Error(
      `${where}: contiene referencias o entidades no permitidas.`,
    );
  }
  const root = source.match(/<svg\b([^>]*)>([\s\S]*)<\/svg>/);
  const viewBox = root?.[1]?.match(/viewBox="([^"]+)"/)?.[1];
  if (!root || !viewBox)
    throw new Error(`${where}: falta el elemento <svg> con viewBox.`);
  return { kind: "multi", viewBox, markup: (root[2] ?? "").trim() };
}

const multiIcons = Object.fromEntries(
  Object.entries(svgFiles).map(([file, source]) => [
    file
      .split("/")
      .pop()
      ?.replace(/\.svg$/, "") ?? file,
    parseMultiSvg(file, source),
  ]),
);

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

for (const slug of Object.keys(multiIcons)) {
  if (slug in icons) {
    throw new Error(
      `src/assets/tech-icons/${slug}.svg: el slug "${slug}" ya existe en src/assets/tech-icons.json.`,
    );
  }
}

/** ¿Existe un logo con este slug (en el JSON o como archivo SVG)? */
export function hasTechIcon(slug: string): boolean {
  return slug in icons || slug in multiIcons;
}

/** Devuelve el logo `slug`: de un color (con colores por modo) o de varios colores. */
export function getTechIcon(slug: string): TechIcon | undefined {
  const multi = multiIcons[slug];
  if (multi) return multi;
  const icon = icons[slug];
  if (!icon) return undefined;
  return {
    kind: "mono",
    paths: Array.isArray(icon.path) ? icon.path : [icon.path],
    viewBox: icon.viewBox ?? "0 0 24 24",
    colorDark: colorFor(
      icon.hex,
      contrastData.superficieOscura,
      contrastData.aclararHacia,
    ),
    colorLight: colorFor(
      icon.hex,
      contrastData.superficieClara,
      contrastData.oscurecerHacia,
    ),
  };
}
