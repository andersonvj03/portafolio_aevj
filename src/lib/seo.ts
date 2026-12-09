import type { Profile } from "./profile";

/** Rutas (relativas a la base del sitio) de los archivos de `public/` usados en el `<head>`. */
export const seoAssets = {
  ogImage: "og-image.png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  faviconSvg: "favicon.svg",
  faviconPng: "favicon.png",
  appleTouchIcon: "apple-touch-icon.png",
};

/** Idioma y región para Open Graph. */
export const ogLocale = "es_ES";

/** Texto alternativo de la imagen de vista previa. */
export const ogImageAlt = (name: string, role: string) => `${name} — ${role}`;

const maxDescription = 160;

/** Recorta un texto a `max` caracteres sin partir palabras, con «…». */
function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export interface SeoData {
  title: string;
  description: string;
  /** URL pública de la página (absoluta, con la base). */
  canonical: string;
  /** Convierte una ruta de `public/` en URL absoluta. */
  absolute: (path: string) => string;
  /** Datos estructurados schema.org `Person`. */
  jsonLd: Record<string, unknown>;
}

/**
 * Construye los datos SEO desde el perfil.
 * `site` es `Astro.site` y `base` es `import.meta.env.BASE_URL` (p. ej. `/portafolio_aevj`).
 */
export function buildSeo(profile: Profile, site: URL, base: string): SeoData {
  const basePath = base.endsWith("/") ? base : `${base}/`;
  const absolute = (path: string) => new URL(`${basePath}${path}`, site).href;
  const canonical = absolute("");
  const description =
    profile.description ?? truncate(profile.summary[0] ?? "", maxDescription);

  return {
    title: `${profile.name} — ${profile.role}`,
    description,
    canonical,
    absolute,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.role,
      description,
      url: canonical,
      image: absolute(seoAssets.ogImage),
      sameAs: profile.links.map((link) => link.url),
    },
  };
}
