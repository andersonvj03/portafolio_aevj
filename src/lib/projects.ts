import { getCollection, type CollectionEntry } from "astro:content";

/** Proyecto validado (la imagen ya llega como `ImageMetadata` gracias a `image()`). */
export type Project = CollectionEntry<"projects">["data"];

/** Textos visibles de las tarjetas de proyecto. */
export const projectLabels = {
  contribution: "Mi aporte",
  technologies: "Tecnologías",
  demo: "Ver demo",
  repo: "Ver código",
  /** Se añade, oculto visualmente, tras el texto del enlace: «Ver código de <título>». */
  linkTarget: (title: string) => ` de ${title}`,
};

/**
 * Devuelve los proyectos validados y ordenados (destacados primero, luego por `order`).
 * Además de los esquemas, comprueba lo que cruza archivos o colecciones:
 * `slug` = nombre del archivo, `order` único y tecnologías existentes en `skills.json`.
 */
export async function getProjects(skillNames: Set<string>): Promise<Project[]> {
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
    for (const tech of data.technologies) {
      if (!skillNames.has(tech)) {
        throw new Error(
          `${where} → technologies: "${tech}" no coincide con ningún "name" de src/content/skills.json.`,
        );
      }
    }
  }

  return entries
    .map((entry) => entry.data)
    .sort(
      (a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order,
    );
}
