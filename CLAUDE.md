# CLAUDE.md

Landing page pública de RootOrg (Vite + React 19 + TS + Tailwind v4 + Framer Motion + react-i18next). Hermana de `../root-org-frontend` (Flutter) y `../root-org-backend` (Spring). Ver README.md para comandos y estructura.

## Reglas
- Todo texto visible va en `src/i18n/locales/es.json` **y** `en.json`; nunca hardcodear copy en componentes. Arrays/objetos se leen con `tList(t, key)` (`src/lib/i18n.ts`).
- Colores solo vía tokens (`bg-primary`, `text-fg-muted`, `bg-accent`…) definidos en `src/styles/globals.css`, que replican `root-org-frontend/lib/core/design_system/colors/app_palette.dart` / `app_colors.dart`. Nunca texto blanco sobre naranja: usar `text-on-accent`.
- Dark mode = `data-theme="dark"` en `<html>` (script en index.html + `useTheme`); la variante `dark:` de Tailwind está ligada a eso.
- Enlaces a la app: `links` de `src/config/env.ts` (rutas espejo de `AuthRoutes` en el front Flutter).
- Animaciones: `Reveal`/`Stagger` + variantes de `src/lib/motion.ts`; `MotionConfig reducedMotion="user"` en App.
- Antes de terminar: `npm run lint && npm test && npm run build`.
