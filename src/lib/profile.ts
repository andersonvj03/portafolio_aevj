import type { z } from "astro/zod";
import { linkIcons, profileSchema } from "../content.config";
import profileData from "../content/profile.json";

const SOURCE = "src/content/profile.json";

export type Profile = z.infer<typeof profileSchema>;
export type ProfileLink = Profile["links"][number];
export type LinkIcon = (typeof linkIcons)[number];

/** Textos visibles del footer de contacto (no son datos personales). */
export const contactLabels = {
  intro: "Si mi perfil encaja con lo que buscas, escríbeme o encuéntrame en:",
  emailLabel: "Correo",
  /** Botón del encabezado que lleva al footer de contacto (feature 019). */
  cta: "Hablemos",
  copyright: (year: number, name: string) => `© ${year} ${name}`,
  /** Tarjeta de perfiles de «Sobre mí» y columnas del footer (feature 020). */
  profilesTitle: "Encuéntrame en",
  sectionsColumn: "Secciones",
  profilesColumn: "Perfiles",
};

/** `https://github.com/usuario` → `github.com/usuario` (sin `www.` ni barra final). */
export function linkHandle(url: string): string {
  const { hostname, pathname } = new URL(url);
  return decodeURIComponent(
    `${hostname.replace(/^www\./, "")}${pathname}`.replace(/\/$/, ""),
  );
}

/** Convierte `["links", 0, "url"]` en `links[0].url`. */
function formatPath(path: PropertyKey[]): string {
  return path
    .map((key, index) =>
      typeof key === "number"
        ? `[${key}]`
        : `${index > 0 ? "." : ""}${String(key)}`,
    )
    .join("");
}

/**
 * Devuelve el perfil validado con `profileSchema`.
 * Rompe el build con un mensaje por campo inválido: `src/content/profile.json → campo: motivo`.
 */
export function getProfile(): Profile {
  const result = profileSchema.safeParse(profileData);
  if (!result.success) {
    const details = result.error.issues
      .map(
        (issue) =>
          `  - ${SOURCE} → ${formatPath(issue.path) || "(raíz)"}: ${issue.message}`,
      )
      .join("\n");
    throw new Error(`El perfil no es válido:\n${details}`);
  }
  return result.data;
}
