import { getCollection, type CollectionEntry } from "astro:content";
import { skillCategories, type skillLevels } from "../content.config";
import { hasTechIcon } from "./tech-icons";

export type Skill = CollectionEntry<"skills">["data"];
export type SkillCategory = (typeof skillCategories)[number];
export type SkillLevel = (typeof skillLevels)[number];

/** Título visible de cada grupo (el orden lo fija `skillCategories`). */
export const categoryLabels: Record<SkillCategory, string> = {
  lenguaje: "Lenguajes",
  framework: "Frameworks",
  herramienta: "Herramientas",
  otro: "Análisis y metodologías",
};

/** Texto visible de cada nivel. */
/** Número de habilidades de cada celda (feature 020). */
export const countLabel = (count: number) =>
  `${count} ${count === 1 ? "habilidad" : "habilidades"}`;

export const levelLabels: Record<SkillLevel, string> = {
  basico: "Básico",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
};

/**
 * Devuelve las habilidades validadas por el esquema, en el orden del archivo.
 * Comprueba además que no haya `name` repetidos (Zod valida entrada por entrada).
 */
export async function getSkills(): Promise<Skill[]> {
  const skills = (await getCollection("skills"))
    .map((entry) => entry.data)
    .sort((a, b) => a.position - b.position);
  const names = new Set<string>();
  for (const skill of skills) {
    if (names.has(skill.name)) {
      throw new Error(
        `src/content/skills.json → "${skill.id}" → name: "${skill.name}" está repetido.`,
      );
    }
    names.add(skill.name);
    if (skill.icon && !hasTechIcon(skill.icon)) {
      throw new Error(
        `src/content/skills.json → "${skill.id}" → icon: "${skill.icon}" no existe en src/assets/tech-icons.json.`,
      );
    }
  }
  return skills;
}

export interface SkillGroup {
  category: SkillCategory;
  label: string;
  skills: Skill[];
}

/** Agrupa por categoría en orden fijo y omite los grupos vacíos. */
export function groupByCategory(skills: Skill[]): SkillGroup[] {
  return skillCategories
    .map((category) => ({
      category,
      label: categoryLabels[category],
      skills: skills.filter((skill) => skill.category === category),
    }))
    .filter((group) => group.skills.length > 0);
}
