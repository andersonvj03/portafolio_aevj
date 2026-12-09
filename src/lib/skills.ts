import type { Skill, SkillCategory, SkillLevel } from "../types";

const SOURCE = "src/content/skills.json";

/** Orden fijo de los grupos y su título visible. */
export const categoryLabels: Record<SkillCategory, string> = {
  lenguaje: "Lenguajes",
  framework: "Frameworks",
  herramienta: "Herramientas",
  otro: "Análisis y metodologías",
};

/** Texto visible de cada nivel. */
export const levelLabels: Record<SkillLevel, string> = {
  basico: "Básico",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
};

const categories = Object.keys(categoryLabels) as SkillCategory[];
const levels = Object.keys(levelLabels) as SkillLevel[];

/** Forma de cada entrada tal como llega del JSON importado (sin validar). */
interface RawSkill {
  id: string;
  name: string;
  category: string;
  level?: string;
}

function isCategory(value: string): value is SkillCategory {
  return (categories as string[]).includes(value);
}

function isLevel(value: string): value is SkillLevel {
  return (levels as string[]).includes(value);
}

/**
 * Valida las habilidades y devuelve datos tipados.
 * Rompe el build con un mensaje claro (archivo + habilidad + campo) si algo es inválido.
 */
export function parseSkills(raw: RawSkill[]): Skill[] {
  const ids = new Set<string>();
  const names = new Set<string>();

  return raw.map((entry, index) => {
    const where = `${SOURCE} → [${index}] "${entry.name ?? entry.id ?? "?"}"`;

    if (!entry.id?.trim()) throw new Error(`${where} → id: es obligatorio.`);
    if (!entry.name?.trim())
      throw new Error(`${where} → name: es obligatorio.`);
    if (ids.has(entry.id))
      throw new Error(`${where} → id: "${entry.id}" está repetido.`);
    if (names.has(entry.name))
      throw new Error(`${where} → name: "${entry.name}" está repetido.`);
    if (!isCategory(entry.category)) {
      throw new Error(
        `${where} → category: "${entry.category}" no es válida (usa: ${categories.join(", ")}).`,
      );
    }
    if (entry.level !== undefined && !isLevel(entry.level)) {
      throw new Error(
        `${where} → level: "${entry.level}" no es válido (usa: ${levels.join(", ")}).`,
      );
    }

    ids.add(entry.id);
    names.add(entry.name);

    const skill: Skill = {
      id: entry.id,
      name: entry.name,
      category: entry.category,
    };
    if (entry.level !== undefined) skill.level = entry.level;
    return skill;
  });
}

export interface SkillGroup {
  category: SkillCategory;
  label: string;
  skills: Skill[];
}

/** Agrupa por categoría en el orden fijo de `categoryLabels` y omite los grupos vacíos. */
export function groupByCategory(skills: Skill[]): SkillGroup[] {
  return categories
    .map((category) => ({
      category,
      label: categoryLabels[category],
      skills: skills.filter((skill) => skill.category === category),
    }))
    .filter((group) => group.skills.length > 0);
}
