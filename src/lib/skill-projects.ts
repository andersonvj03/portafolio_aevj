import type { Project } from "./projects";
import type { Skill } from "./skills";

/** Enlace de una habilidad a un proyecto que la demuestra. */
export interface ProjectRef {
  title: string;
  /** Ancla de la tarjeta del proyecto: `proyecto-<slug>`. */
  anchor: string;
}

/** Texto visible antes de la lista de proyectos de una habilidad. */
export const usedInLabel = "Usado en:";

/** Id del `<article>` de un proyecto, destino de los enlaces desde las habilidades. */
export const projectAnchor = (slug: string) => `proyecto-${slug}`;

/**
 * Deriva el índice `nombre de habilidad → proyectos` de `projects[].technologies`
 * (la relación no se escribe en dos sitios).
 * - Rompe el build si una tecnología no coincide exactamente con un `name` de `skills.json`.
 * - Avisa en consola (sin romper) de las habilidades que ningún proyecto respalda.
 */
export function buildSkillIndex(
  skills: Skill[],
  projects: Project[],
): Map<string, ProjectRef[]> {
  const index = new Map<string, ProjectRef[]>(
    skills.map((skill) => [skill.name, []]),
  );

  for (const project of projects) {
    for (const tech of project.technologies) {
      const refs = index.get(tech);
      if (!refs) {
        throw new Error(
          `src/content/projects/${project.slug}.json → technologies: "${tech}" no coincide con ningún "name" de src/content/skills.json.`,
        );
      }
      refs.push({ title: project.title, anchor: projectAnchor(project.slug) });
    }
  }

  const unbacked = [...index]
    .filter(([, refs]) => refs.length === 0)
    .map(([name]) => name);
  if (unbacked.length > 0) {
    console.warn(
      `[habilidades] ${unbacked.length} sin ningún proyecto que las respalde: ${unbacked.join(", ")}.`,
    );
  }

  return index;
}
