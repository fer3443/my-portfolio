# MEMORY.md

Memoria entre sesiones. Reglas de uso: ver sección "Memory" en `AGENTS.md`.

## Estado actual

- Último release en producción: #20 (2026-11-11): nav desktop sin "Contacto" duplicado y botón Contactame corregido (#19). `dev` sincronizado con `main`.
- En curso: `fix/navegacion-i18n`. Header, Nav, MobileNav y LocaleSwitcher pasan a `@/i18n/navigation` con rutas internas (`/services`, etc.); se agregó `'/'` a `pathnames`. Arregla: link activo nunca resaltado en `es` (comparaba `/es/services` con `/es/servicios`), redirect extra en cada clic, y cambio de idioma que mandaba a `/en/servicios`.
- `docs/actualizar-memoria-19` quedó absorbida por esta rama; se puede borrar.

## Errores conocidos sin resolver

- Reportado: el botón Contactame disparaba el submit del form en `/contacto`. No se reprodujo con clic (el header está fuera del `<form>`); falta saber cómo se vio.

## Decisiones (y por qué)

- Tras cada release se trae `main` a `dev` (fast-forward si es posible): evita que el merge commit del release quede solo en `main` y genere divergencia.
- Actualizaciones solo de `MEMORY.md` pueden ir junto al siguiente cambio en vez de un PR propio, para no abrir PRs triviales.
- Gitflow `feature|fix|docs|chore/*` → `dev` (squash) → `main` (merge commit): historial limpio en `dev` y releases claras en `main`.
- El contenido de páginas vive en `messages/{es,en}.json`: un solo lugar para traducir; ambos archivos deben mantener la misma estructura.

## Errores a evitar

- No dar por buena una UI solo con `build`/`lint`: verificar en navegador (desktop + mobile, ambos locales si cambió contenido).
- Usar `Link`/`useRouter` de `@/i18n/navigation`, no de `next/*`, o se rompen las rutas localizadas. Excepciones válidas: links externos (`next/link`), `usePathname` de `next/navigation` como key de las transiciones (URL real) y `notFound`.
- No correr `npm run build` con el dev server levantado: pisa `.next` y el dev server responde 500.
- Ramas squash-mergeadas: `git branch -d` no las reconoce como mergeadas; comparar contra `dev` antes de borrar con `-D`.
