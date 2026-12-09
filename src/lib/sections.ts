/**
 * Secciones del cuerpo de la página, en orden.
 * `id` es el ancla (en español, visible en la URL) y `title` el `<h2>` de la sección.
 */
export interface Section {
  id: string;
  title: string;
}

export const sections = {
  about: { id: "sobre-mi", title: "Sobre mí" },
  skills: { id: "habilidades", title: "Habilidades" },
  projects: { id: "proyectos", title: "Proyectos" },
  experience: { id: "experiencia", title: "Experiencia y formación" },
} as const satisfies Record<string, Section>;
