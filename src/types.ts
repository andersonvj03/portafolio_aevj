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
  /** Correo de contacto (se muestra como enlace `mailto:` en el footer). */
  email: string;
  /** Perfiles externos (GitHub, LinkedIn…). */
  links: ProfileLink[];
}

/** Iconos disponibles en `Icon.astro`. */
export type LinkIcon = "github" | "linkedin" | "email" | "web";

/** Enlace a un perfil externo. */
export interface ProfileLink {
  /** Texto visible del enlace. */
  label: string;
  /** URL absoluta con `https://`. */
  url: string;
  icon: LinkIcon;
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

/** Un proyecto de `src/content/projects/<slug>.json`. */
export interface Project {
  title: string;
  /** Slug único; coincide con el nombre del archivo. */
  slug: string;
  /** Qué es, en 1–2 líneas. */
  summary: string;
  /** Qué aporté yo. */
  contribution: string;
  /** Nombres exactos de `skills.json`. */
  technologies: string[];
  /** Nombre de archivo de la captura dentro de `src/assets/projects/` (p. ej. `mi-proyecto.png`). */
  image?: string;
  /** Texto alternativo; obligatorio si hay `image`. */
  imageAlt?: string;
  demoUrl?: string;
  repoUrl?: string;
  /** Los destacados se muestran primero. */
  featured: boolean;
  /** Orden ascendente dentro de destacados y no destacados. */
  order: number;
}
