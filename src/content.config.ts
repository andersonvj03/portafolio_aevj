/**
 * Esquemas del contenido del portafolio (feature 008).
 * Un dato inválido rompe `npm run check` / `npm run build` indicando el archivo y el campo.
 */
import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// Mensajes de error de Zod en español.
z.config(z.locales.es());

/** Valores cerrados del modelo de datos (ver `spec/constitution/tech-stack.md`). */
export const skillCategories = [
  "lenguaje",
  "framework",
  "herramienta",
  "otro",
] as const;
export const skillLevels = ["basico", "intermedio", "avanzado"] as const;
export const linkIcons = ["github", "linkedin", "email", "web"] as const;
export const experienceTypes = ["trabajo", "educacion", "curso"] as const;

const text = z.string().trim().min(1, { error: "no puede estar vacío" });

const webUrl = z.url({
  protocol: /^https?$/,
  error: "debe ser una URL completa que empiece por http:// o https://",
});

const httpsUrl = z.url({
  protocol: /^https$/,
  error: "debe ser una URL completa que empiece por https://",
});

const skills = defineCollection({
  // El parser añade `position` (orden en el archivo): `getCollection()` ordena por id
  // y las habilidades deben mostrarse en el orden en que se escriben.
  loader: file("src/content/skills.json", {
    parser: (fileContent) =>
      (JSON.parse(fileContent) as Record<string, unknown>[]).map(
        (entry, position) => ({
          ...entry,
          position,
        }),
      ),
  }),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, {
      error:
        "debe ser un slug en minúsculas con guiones (p. ej. google-apps-script)",
    }),
    name: text,
    category: z.enum(skillCategories),
    level: z.enum(skillLevels).optional(),
    /** Slug del logo en `src/assets/tech-icons.json` (feature 018). */
    icon: z
      .string()
      .regex(/^[a-z0-9]+$/, {
        error: "debe ser el slug de Simple Icons (p. ej. javascript)",
      })
      .optional(),
    /** Interno: lo añade el parser, no se escribe en el JSON. */
    position: z.number(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z
      .object({
        title: text,
        slug: text,
        summary: text,
        contribution: text,
        technologies: z
          .array(text)
          .min(1, { error: "debe incluir al menos una tecnología" }),
        /** Ruta relativa al JSON, p. ej. `../../assets/projects/captura.png`. */
        image: image().optional(),
        imageAlt: text.optional(),
        demoUrl: webUrl.optional(),
        repoUrl: webUrl.optional(),
        featured: z.boolean(),
        order: z.number(),
      })
      .refine(
        (project) => project.demoUrl || project.repoUrl || project.image,
        {
          error:
            'necesita al menos una prueba: "demoUrl", "repoUrl" o "image" (Mostrar, no solo decir)',
          path: ["demoUrl"],
        },
      )
      .refine((project) => !project.image || project.imageAlt, {
        error: 'es obligatorio cuando hay "image"',
        path: ["imageAlt"],
      }),
});

/** Fecha `YYYY-MM` o, si solo se conoce el año, `YYYY`. Se ordena como texto. */
const yearMonth = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, {
  error: "debe tener el formato YYYY-MM (p. ej. 2024-03) o YYYY",
});

const experience = defineCollection({
  loader: file("src/content/experience.json"),
  schema: z
    .object({
      id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, {
        error: "debe ser un slug en minúsculas con guiones",
      }),
      type: z.enum(experienceTypes),
      title: text,
      organization: text,
      start: yearMonth,
      /** Sin `end` = actualidad. */
      end: yearMonth.optional(),
      description: text.optional(),
    })
    .refine(
      (item) =>
        !item.end ||
        item.end.slice(0, 4) + (item.end.slice(4) || "-12") >= item.start,
      {
        error: 'no puede ser anterior a "start"',
        path: ["end"],
      },
    ),
});

/** Perfil: un único objeto, validado con este esquema desde `src/lib/profile.ts`. */
export const profileSchema = z
  .object({
    name: text,
    role: text,
    tagline: text.optional(),
    /** Titular del encabezado (feature 019); la frase entre *asteriscos* se resalta. */
    headline: text
      .refine((value) => (value.match(/\*/g) ?? []).length % 2 === 0, {
        error: "los * deben ir en pareja: *frase resaltada*",
      })
      .optional(),
    /** Disponibilidad, p. ej. «Disponible para nuevas oportunidades» (feature 019). */
    availability: text.optional(),
    summary: z.array(text).min(1, { error: "debe tener al menos un párrafo" }),
    /** Nombre de archivo de la foto dentro de `src/assets/`. */
    photo: text.optional(),
    photoAlt: text.optional(),
    /** Meta descripción para buscadores y vistas previas. */
    description: text
      .max(160, { error: "debe tener como máximo 160 caracteres" })
      .optional(),
    location: text.optional(),
    email: z.email({ error: "no es un correo válido" }),
    links: z.array(
      z.object({
        label: text,
        url: httpsUrl,
        icon: z.enum(linkIcons),
      }),
    ),
    /** CV en PDF: ruta dentro de `public/` (p. ej. `cv/mi-cv.pdf`) o URL `https://`. */
    cvUrl: z
      .string()
      .refine(
        (value) =>
          /^https:\/\/\S+$/.test(value) ||
          /^[a-z0-9][a-z0-9/_-]*\.pdf$/.test(value),
        {
          error:
            "debe ser una ruta dentro de public/ terminada en .pdf (p. ej. cv/mi-cv.pdf) o una URL https://",
        },
      )
      .optional(),
  })
  .refine((profile) => !profile.photo || profile.photoAlt, {
    error: 'es obligatorio cuando hay "photo"',
    path: ["photoAlt"],
  });

export const collections = { skills, projects, experience };
