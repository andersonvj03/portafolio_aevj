import { getCollection, type CollectionEntry } from "astro:content";
import type { experienceTypes } from "../content.config";

export type ExperienceItem = CollectionEntry<"experience">["data"];
export type ExperienceType = (typeof experienceTypes)[number];

/** Texto visible de cada tipo (el tipo nunca se indica solo con color). */
export const experienceTypeLabels: Record<ExperienceType, string> = {
  trabajo: "Trabajo",
  educacion: "Educación",
  curso: "Curso",
};

/** Texto para un elemento sin `end`. */
export const currentLabel = "Actualidad";

const monthFormat = new Intl.DateTimeFormat("es", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** `2024-03` → «mar 2024»; `2021` → «2021». */
export function formatDate(value: string): string {
  const [year, month] = value.split("-").map(Number);
  if (!month) return String(year);
  return monthFormat.format(new Date(Date.UTC(year, month - 1, 1)));
}

/** Devuelve la experiencia y formación ordenadas por `start` descendente. */
export async function getExperience(): Promise<ExperienceItem[]> {
  const items = (await getCollection("experience")).map((entry) => entry.data);
  // `YYYY-MM` y `YYYY` se ordenan bien como texto.
  return items.sort((a, b) => b.start.localeCompare(a.start));
}
