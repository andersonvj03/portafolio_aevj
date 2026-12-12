import { getCollection, type CollectionEntry } from "astro:content";
import { warnIfOversized } from "./assets";

/** Proyecto validado (la imagen ya llega como `ImageMetadata` gracias a `image()`). */
export type Project = CollectionEntry<"projects">["data"];

/** Anchos generados para las capturas (Astro omite los mayores que el original). */
export const cardImageWidths = [320, 480, 640, 960, 1280];

/**
 * Ancho que ocupa la captura en la fila del proyecto (feature 020): todo el ancho en
 * móvil y tableta; la columna derecha (≈ 36rem) desde 64rem.
 */
export const cardImageSizes = "(min-width: 64rem) 36rem, 92vw";

/** Anchos y tamaño de la captura destacada bajo el encabezado (feature 020). */
export const showcaseImageWidths = [480, 800, 1280];
export const showcaseImageSizes = "(min-width: 76rem) 72rem, 92vw";

/** Textos visibles de las tarjetas de proyecto. */
export const projectLabels = {
  /** Etiqueta de la captura destacada y del índice de proyectos (feature 020). */
  featured: "Proyecto destacado",
  index: "Índice de proyectos",
  contribution: "Mi aporte",
  technologies: "Tecnologías",
  demo: "Ver demo",
  repo: "Ver código",
  /** Se añade, oculto visualmente, tras el texto del enlace: «Ver código de <título>». */
  linkTarget: (title: string) => ` de ${title}`,
};

/**
 * Devuelve los proyectos validados y ordenados (destacados primero, luego por `order`).
 * Además de los esquemas, comprueba lo que cruza archivos: `slug` = nombre del archivo
 * y `order` único. Que cada tecnología exista en `skills.json` lo valida `buildSkillIndex()`.
 */
export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection("projects");
  const orders = new Map<number, string>();

  for (const { data, filePath } of entries) {
    // El loader `glob` usa `slug` como id, así que se compara con el nombre real del archivo.
    const where = filePath ?? `src/content/projects/${data.slug}.json`;
    const fileName = where
      .split("/")
      .pop()
      ?.replace(/\.json$/, "");
    if (data.slug !== fileName) {
      throw new Error(
        `${where} → slug: "${data.slug}" debe coincidir con el nombre del archivo ("${fileName}").`,
      );
    }
    const other = orders.get(data.order);
    if (other) {
      throw new Error(`${where} → order: ${data.order} ya lo usa "${other}".`);
    }
    orders.set(data.order, data.slug);
    if (data.image) warnIfOversized(data.image, `${where} → image`);
  }

  return entries
    .map((entry) => entry.data)
    .sort(
      (a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order,
    );
}

/** Primer proyecto destacado con captura, para mostrarlo bajo el encabezado (feature 020). */
export function getShowcaseProject(
  projects: Project[],
): (Project & { image: NonNullable<Project["image"]> }) | undefined {
  return projects.find(
    (project): project is Project & { image: NonNullable<Project["image"]> } =>
      project.featured && Boolean(project.image),
  );
}
