/**
 * Tipos manuales del contenido (Fase 1).
 * La feature 008 los sustituye por tipos inferidos de los esquemas Zod.
 * Cada feature añade aquí solo los campos que usa.
 */

/** Datos personales y profesionales (`src/content/profile.json`). */
export interface Profile {
  /** Nombre que se muestra como único `<h1>` y como `<title>`. */
  name: string;
  /** Rol o título profesional. */
  role: string;
  /** Frase corta opcional que resume lo que hago. */
  tagline?: string;
  /** Presentación de "Sobre mí": un elemento por párrafo (2–4 párrafos cortos). */
  summary: string[];
  /** Nombre de archivo de la foto dentro de `src/assets/` (p. ej. `profile.webp`). */
  photo?: string;
  /** Texto alternativo de la foto; obligatorio si hay `photo`. */
  photoAlt?: string;
}

/** Categorías cerradas de habilidades (en este orden se muestran). */
export type SkillCategory = "lenguaje" | "framework" | "herramienta" | "otro";

/** Nivel opcional de una habilidad; se muestra como texto, nunca como barra. */
export type SkillLevel = "basico" | "intermedio" | "avanzado";

/** Una habilidad de `src/content/skills.json`. */
export interface Skill {
  /** Slug único (p. ej. `google-apps-script`). */
  id: string;
  /** Nombre oficial; los proyectos lo referencian tal cual en `technologies`. */
  name: string;
  category: SkillCategory;
  level?: SkillLevel;
}
