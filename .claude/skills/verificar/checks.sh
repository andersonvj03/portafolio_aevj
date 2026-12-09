#!/usr/bin/env bash
# Comprobaciones automáticas del proyecto para /verificar.
# Solo lee: no modifica archivos del repositorio (el build escribe en dist/, que está ignorado).
# Salida: una línea por comprobación con [PASS] [FAIL] [WARN] o [SKIP], seguida de la evidencia.
# Uso: bash .claude/skills/verificar/checks.sh   (desde la raíz del proyecto)

set -u
cd "$(git rev-parse --show-toplevel 2>/dev/null || pwd)"

fails=0
warns=0

pass() { echo "[PASS] $1"; }
fail() { echo "[FAIL] $1"; fails=$((fails + 1)); }
warn() { echo "[WARN] $1"; warns=$((warns + 1)); }
skip() { echo "[SKIP] $1"; }
evidence() { sed -n '1,20p' | sed 's/^/       /'; }

# Carpetas de código fuente que existen (evita errores de grep antes de la feature 001).
src_dirs=()
for d in src/components src/layouts src/pages src/lib; do [ -d "$d" ] && src_dirs+=("$d"); done

echo "== 1. Comandos del proyecto =="
if [ ! -f package.json ]; then
  skip "No existe package.json (el proyecto Astro aún no está creado: feature 001)."
else
  if out=$(npm run --silent check 2>&1); then pass "npm run check"; else fail "npm run check"; echo "$out" | tail -n 20 | evidence; fi
  if out=$(npx --no-install prettier --check . 2>&1); then pass "prettier --check (formato)"; else fail "prettier --check: hay archivos sin formatear (ejecuta npm run format)"; echo "$out" | grep -v '^Checking' | evidence; fi
  if out=$(npm run --silent build 2>&1); then pass "npm run build"; else fail "npm run build"; echo "$out" | tail -n 20 | evidence; fi
fi

echo
echo "== 2. HTML generado (dist/) =="
html=dist/index.html
if [ ! -f "$html" ]; then
  skip "No existe $html (sin build)."
else
  # JavaScript en el cliente: cualquier <script> que no sea JSON-LD.
  scripts=$(grep -rhoE '<script[^>]*>' dist --include='*.html' | grep -v 'application/ld+json' || true)
  jsfiles=$(find dist -name '*.js' 2>/dev/null)
  if [ -z "$scripts$jsfiles" ]; then pass "Sin JavaScript en el cliente"; else warn "Hay JavaScript en el cliente: solo es válido si la spec de la feature lo permite (p. ej. menú móvil, 011)"; { echo "$scripts"; echo "$jsfiles"; } | grep -v '^$' | evidence; fi

  h1=$(grep -oE '<h1[ >]' "$html" | wc -l)
  if [ "$h1" -eq 1 ]; then pass "Exactamente un <h1>"; elif [ "$h1" -eq 0 ]; then warn "No hay <h1> (correcto solo antes de la feature 002)"; else fail "Hay $h1 elementos <h1>; debe haber uno solo"; fi

  lang=$(grep -oE '<html[^>]*lang="es"' "$html" || true)
  if [ -n "$lang" ]; then pass '<html lang="es">'; else fail 'Falta lang="es" en <html>'; fi

  bad_links=$(grep -oE '<a\b[^>]*>' "$html" | grep -E 'href="https?://' | grep -vE 'target="_blank"' ; \
              grep -oE '<a\b[^>]*>' "$html" | grep -E 'href="https?://' | grep -E 'target="_blank"' | grep -vE 'rel="[^"]*noopener' ; \
              grep -oE '<a\b[^>]*>' "$html" | grep -E 'href="https?://' | grep -E 'target="_blank"' | grep -E 'rel="[^"]*noopener' | grep -vE 'rel="[^"]*noreferrer')
  if [ -z "$bad_links" ]; then pass 'Enlaces externos con target="_blank" y rel="noopener noreferrer"'; else fail 'Enlaces externos sin target="_blank" o sin rel="noopener noreferrer"'; echo "$bad_links" | sort -u | evidence; fi

  no_alt=$(grep -oE '<img\b[^>]*>' "$html" | grep -v 'alt=' || true)
  if [ -z "$no_alt" ]; then pass "Todas las <img> tienen alt"; else fail "Imágenes sin alt"; echo "$no_alt" | evidence; fi

  if [ -z "$(grep -oE '<section[^>]*>' "$html" | grep -v 'id="' || true)" ]; then pass "Todas las <section> tienen id"; else fail "Hay <section> sin id"; grep -oE '<section[^>]*>' "$html" | grep -v 'id="' | evidence; fi
fi

echo
echo "== 3. Código fuente (src/) =="
if [ ${#src_dirs[@]} -eq 0 ]; then
  skip "No existe código en src/ todavía."
else
  colors=$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\(' "${src_dirs[@]}" --include='*.astro' --include='*.css' --include='*.ts' | grep -vE 'href="#|id="#' || true)
  if [ -z "$colors" ]; then pass "Sin colores fijos fuera de global.css"; else fail "Colores fijos en componentes (usa tokens de :root)"; echo "$colors" | evidence; fi

  # Cada valor con unidad por separado; se excluyen los breakpoints oficiales (48rem, 64rem).
  sizes=$(grep -rnoE '\b[0-9]*\.?[0-9]+(px|rem|em)\b' "${src_dirs[@]}" --include='*.astro' --include='*.css' | grep -vE ':(48|64)rem$' || true)
  if [ -z "$sizes" ]; then pass "Sin tamaños fijos fuera de global.css"; else warn "Posibles tamaños fijos (revisa si deberían ser tokens; los breakpoints 48rem/64rem son válidos)"; echo "$sizes" | evidence; fi

  anys=$(grep -rnE ':\s*any\b|\bas any\b|<any>' src --include='*.ts' --include='*.astro' || true)
  if [ -z "$anys" ]; then pass "Sin any en TypeScript"; else warn "Uso de any: debe estar justificado en un comentario"; echo "$anys" | evidence; fi

  raw_img=$(grep -rnE '<img\b' "${src_dirs[@]}" --include='*.astro' || true)
  if [ -z "$raw_img" ]; then pass "Imágenes con <Image />/<Picture /> (sin <img> directo)"; else fail "<img> directo en lugar de <Image /> o <Picture />"; echo "$raw_img" | evidence; fi

  emails=$(grep -rnE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' src | grep -v 'src/content/profile.json' || true)
  if [ -z "$emails" ]; then pass "Sin correos fuera de profile.json"; else fail "Datos personales fuera de src/content/profile.json"; echo "$emails" | evidence; fi

  motion=$(grep -rnE 'animation|transition|scroll-behavior:\s*smooth' src --include='*.astro' --include='*.css' || true)
  if [ -z "$motion" ]; then pass "Sin animaciones"; else warn "Animaciones: comprueba que estén dentro de @media (prefers-reduced-motion: no-preference)"; echo "$motion" | evidence; fi
fi

echo
echo "== 4. Dependencias y secretos =="
if [ -f package.json ]; then
  forbidden=$(grep -oE '"(react|react-dom|vue|svelte|preact|solid-js|@astrojs/(react|vue|svelte|preact|solid-js|tailwind)|tailwindcss|bootstrap|bulma|@google-analytics/[^"]*|react-ga[^"]*)"' package.json || true)
  if [ -z "$forbidden" ]; then pass "Sin frameworks de UI/CSS ni analíticas prohibidas"; else fail "Dependencias prohibidas por tech-stack.md"; echo "$forbidden" | evidence; fi

  deps=$(node -e 'const p=require("./package.json");console.log(Object.keys({...p.dependencies,...p.devDependencies}).join("\n"))' 2>/dev/null)
  undocumented=""
  for d in $deps; do grep -rqF "$d" spec/features/*/plan.md 2>/dev/null || undocumented="$undocumented$d"$'\n'; done
  if [ -z "$undocumented" ]; then pass "Todas las dependencias aparecen en algún plan.md"; else warn "Dependencias no justificadas en ningún plan.md"; printf '%s' "$undocumented" | evidence; fi
else
  skip "Sin package.json."
fi

secrets=$(git ls-files | grep -E '(^|/)\.env' | grep -v '\.env\.example$' || true)
if [ -z "$secrets" ]; then pass "Ningún archivo .env versionado"; else fail "Archivos .env en el repositorio"; echo "$secrets" | evidence; fi

echo
echo "== Resumen: $fails FAIL, $warns WARN =="
