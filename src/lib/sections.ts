/**
 * Secciones de la página, en orden. Es la única lista: el menú (`Nav.astro`) y los
 * componentes de cada sección la leen de aquí.
 * `id` es el ancla (en español, visible en la URL), `title` el `<h2>` de la sección y
 * `navLabel` el texto del menú cuando el título es demasiado largo.
 */
export interface Section {
  id: string;
  title: string;
  navLabel?: string;
}

export const sections = {
  about: { id: "sobre-mi", title: "Sobre mí" },
  skills: { id: "habilidades", title: "Habilidades" },
  projects: { id: "proyectos", title: "Proyectos" },
  experience: {
    id: "experiencia",
    title: "Experiencia y formación",
    navLabel: "Experiencia",
  },
  contact: { id: "contacto", title: "¿Hablamos?", navLabel: "Contacto" },
} as const satisfies Record<string, Section>;

/** Enlaces del menú, en el orden de la página. */
export const navItems: { href: string; label: string }[] = Object.values(
  sections,
).map((section: Section) => ({
  href: `#${section.id}`,
  label: section.navLabel ?? section.title,
}));

/** Texto accesible del menú y del enlace con el nombre. */
export const navLabels = {
  nav: "Principal",
  /** Botón que despliega el menú en móvil (feature 021). */
  menu: "Menú",
  home: (name: string) => `${name}, volver al inicio`,
};
