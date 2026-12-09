import type { ImageMetadata } from "astro";
import type { Project } from "../types";
import { loadAsset } from "./assets";

/** Textos visibles de las tarjetas de proyecto. */
export const projectLabels = {
  contribution: "Mi aporte",
  technologies: "Tecnologías",
  demo: "Ver demo",
  repo: "Ver código",
  /** Se añade, oculto visualmente, tras el texto del enlace: «Ver código de <título>». */
  linkTarget: (title: string) => ` de ${title}`,
};

/** Proyecto listo para mostrar: con la imagen ya cargada. */
export interface ProjectView extends Omit<Project, "image"> {
  image?: ImageMetadata;
}

/** Forma de cada archivo tal como llega del JSON (sin validar). */
type RawProject = Partial<Record<keyof Project, unknown>>;

const files = import.meta.glob<RawProject>("/src/content/projects/*.json", {
  eager: true,
  import: "default",
});

function requireText(
  raw: RawProject,
  field: keyof Project,
  where: string,
): string {
  const value = raw[field];
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${where} → ${field}: es obligatorio y debe ser un texto.`);
  }
  return value;
}

function optionalText(
  raw: RawProject,
  field: keyof Project,
  where: string,
): string | undefined {
  const value = raw[field];
  if (value === undefined) return undefined;
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(
      `${where} → ${field}: si se incluye, debe ser un texto no vacío.`,
    );
  }
  return value;
}

function optionalUrl(
  raw: RawProject,
  field: keyof Project,
  where: string,
): string | undefined {
  const value = optionalText(raw, field, where);
  if (value !== undefined && !/^https?:\/\//.test(value)) {
    throw new Error(
      `${where} → ${field}: "${value}" debe empezar por http:// o https://.`,
    );
  }
  return value;
}

/** Valida un archivo de proyecto y devuelve el dato tipado (sin cargar la imagen). */
function parseProject(
  file: string,
  raw: RawProject,
  skillNames: Set<string>,
): Project {
  const where = file.replace(/^\//, "");
  const project: Project = {
    title: requireText(raw, "title", where),
    slug: requireText(raw, "slug", where),
    summary: requireText(raw, "summary", where),
    contribution: requireText(raw, "contribution", where),
    technologies: [],
    featured: false,
    order: 0,
  };

  const expectedSlug = file
    .split("/")
    .pop()
    ?.replace(/\.json$/, "");
  if (project.slug !== expectedSlug) {
    throw new Error(
      `${where} → slug: "${project.slug}" debe coincidir con el nombre del archivo ("${expectedSlug}").`,
    );
  }

  if (!Array.isArray(raw.technologies) || raw.technologies.length === 0) {
    throw new Error(
      `${where} → technologies: debe ser una lista con al menos una tecnología.`,
    );
  }
  for (const tech of raw.technologies) {
    if (typeof tech !== "string" || !skillNames.has(tech)) {
      throw new Error(
        `${where} → technologies: "${String(tech)}" no coincide con ningún "name" de src/content/skills.json.`,
      );
    }
  }
  project.technologies = raw.technologies as string[];

  if (typeof raw.featured !== "boolean") {
    throw new Error(
      `${where} → featured: es obligatorio y debe ser true o false.`,
    );
  }
  project.featured = raw.featured;

  if (typeof raw.order !== "number" || !Number.isFinite(raw.order)) {
    throw new Error(`${where} → order: es obligatorio y debe ser un número.`);
  }
  project.order = raw.order;

  const image = optionalText(raw, "image", where);
  const imageAlt = optionalText(raw, "imageAlt", where);
  const demoUrl = optionalUrl(raw, "demoUrl", where);
  const repoUrl = optionalUrl(raw, "repoUrl", where);

  if (image && !imageAlt) {
    throw new Error(
      `${where} → imageAlt: es obligatorio cuando hay "image" ("${image}").`,
    );
  }
  if (!demoUrl && !repoUrl && !image) {
    throw new Error(
      `${where}: necesita al menos una prueba: "demoUrl", "repoUrl" o "image" (Mostrar, no solo decir).`,
    );
  }

  if (image) project.image = image;
  if (imageAlt) project.imageAlt = imageAlt;
  if (demoUrl) project.demoUrl = demoUrl;
  if (repoUrl) project.repoUrl = repoUrl;
  return project;
}

/**
 * Carga, valida y ordena los proyectos (destacados primero, luego por `order`).
 * `skillNames` son los `name` de `skills.json`: cada tecnología debe coincidir exactamente.
 */
export async function getProjects(
  skillNames: Set<string>,
): Promise<ProjectView[]> {
  const projects = Object.entries(files).map(([file, raw]) =>
    parseProject(file, raw, skillNames),
  );

  const slugs = new Set<string>();
  const orders = new Set<number>();
  for (const project of projects) {
    const where = `src/content/projects/${project.slug}.json`;
    if (slugs.has(project.slug))
      throw new Error(`${where} → slug: "${project.slug}" está repetido.`);
    if (orders.has(project.order))
      throw new Error(`${where} → order: ${project.order} está repetido.`);
    slugs.add(project.slug);
    orders.add(project.order);
  }

  projects.sort(
    (a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order,
  );

  return Promise.all(
    projects.map(async ({ image, ...rest }) => {
      const view: ProjectView = rest;
      if (image) {
        view.image = await loadAsset(
          `projects/${image}`,
          `src/content/projects/${rest.slug}.json → image`,
        );
      }
      return view;
    }),
  );
}
