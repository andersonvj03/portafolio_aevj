/**
 * Tipos mínimos de Node usados en el build (src/lib/cv.ts), declarados aquí para no
 * añadir la dependencia @types/node (feature 017). Si algún día se instala @types/node,
 * borrar este archivo.
 */
declare module "node:fs" {
  export function existsSync(path: string): boolean;
  export function statSync(path: string): { size: number };
}

declare module "node:path" {
  export function join(...paths: string[]): string;
}

declare const process: { cwd(): string };
