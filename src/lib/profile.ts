import type { LinkIcon, Profile, ProfileLink } from "../types";

const SOURCE = "src/content/profile.json";

/** Textos visibles del footer de contacto (no son datos personales). */
export const contactLabels = {
  title: "¿Hablamos?",
  intro: "Si mi perfil encaja con lo que buscas, escríbeme o encuéntrame en:",
  emailLabel: "Correo",
  copyright: (year: number, name: string) => `© ${year} ${name}`,
};

const icons: LinkIcon[] = ["github", "linkedin", "email", "web"];

/** Forma del JSON importado (sin validar). */
interface RawProfile {
  name: string;
  role: string;
  tagline?: string;
  summary: string[];
  photo?: string;
  photoAlt?: string;
  email: string;
  links: { label: string; url: string; icon: string }[];
}

function isIcon(value: string): value is LinkIcon {
  return (icons as string[]).includes(value);
}

/**
 * Valida el perfil y devuelve datos tipados.
 * Rompe el build con un mensaje claro (archivo + campo) si algo es inválido.
 */
export function parseProfile(raw: RawProfile): Profile {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.email ?? "")) {
    throw new Error(
      `${SOURCE} → email: "${raw.email}" no es un correo válido.`,
    );
  }
  if (!Array.isArray(raw.links)) {
    throw new Error(
      `${SOURCE} → links: debe ser una lista (puede estar vacía).`,
    );
  }

  const links: ProfileLink[] = raw.links.map((link, index) => {
    const where = `${SOURCE} → links[${index}]`;
    if (!link.label?.trim())
      throw new Error(`${where} → label: es obligatorio.`);
    if (!/^https:\/\/\S+$/.test(link.url ?? "")) {
      throw new Error(
        `${where} → url: "${link.url}" debe ser una URL completa con https://.`,
      );
    }
    if (!isIcon(link.icon)) {
      throw new Error(
        `${where} → icon: "${link.icon}" no es válido (usa: ${icons.join(", ")}).`,
      );
    }
    return { label: link.label, url: link.url, icon: link.icon };
  });

  return { ...raw, links };
}
