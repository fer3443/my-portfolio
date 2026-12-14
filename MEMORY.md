# MEMORY.md

Memoria entre sesiones. Reglas de uso: ver sección "Memory" en `AGENTS.md`.

## Estado actual

- Último release en producción: #22 (2026-12-14), con #21: navs y selector de idioma usan `@/i18n/navigation` con rutas internas (`/services`, etc.) y `'/'` en `pathnames`. `dev` quedó en fast-forward con `main`.
- En curso: `feature/proyecto-mi-mostrador-online`. Agrega Mi Mostrador Online (repo privado `ecommerce-mvp`, mimostradoronline.com.ar) como proyecto 01 de Trabajos; Movil Renta pasa a 02 y Precios Claros a 03. Imagen: captura de `/t/tienda-demo` a 1440×900 en `public/mi-mostrador-online.png`.

## Errores conocidos sin resolver

- Ninguno. (El reporte del botón Contactame que disparaba el submit quedó confirmado como resuelto.)

## Decisiones (y por qué)

- Tras cada release se trae `main` a `dev` (fast-forward si es posible): evita que el merge commit del release quede solo en `main` y genere divergencia.
- Actualizaciones solo de `MEMORY.md` pueden ir junto al siguiente cambio en vez de un PR propio, para no abrir PRs triviales.
- Gitflow `feature|fix|docs|chore/*` → `dev` (squash) → `main` (merge commit): historial limpio en `dev` y releases claras en `main`.
- El contenido de páginas vive en `messages/{es,en}.json`: un solo lugar para traducir; ambos archivos deben mantener la misma estructura. Editarlos por texto (no reescribir con `JSON.stringify`: cambia el formato de todo el archivo).
- Proyectos con repo privado: el botón de GitHub de Trabajos apunta al perfil (`github.com/fer3443`), no al repo, para no dar 404.

## Errores a evitar

- No dar por buena una UI solo con `build`/`lint`: verificar en navegador (desktop + mobile, ambos locales si cambió contenido).
- Usar `Link`/`useRouter` de `@/i18n/navigation`, no de `next/*`, o se rompen las rutas localizadas. Excepciones válidas: links externos (`next/link`), `usePathname` de `next/navigation` como key de las transiciones (URL real) y `notFound`.
- No correr `npm run build` con el dev server levantado: pisa `.next` y el dev server responde 500.
- Ramas squash-mergeadas: `git branch -d` no las reconoce como mergeadas; comparar contra `dev` antes de borrar con `-D`.
