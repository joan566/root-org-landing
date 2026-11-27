# RootOrg — Landing page

Sitio público de RootOrg (inventario multi‑sede, ventas/POS y equipos). Vive junto a
`root-org-frontend` (app Flutter) y `root-org-backend` (Spring); sus CTAs llevan a la app web Flutter.

## Stack
Vite · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · react‑i18next (ES/EN) · lucide‑react · Vitest.

## Comandos
```bash
npm install
cp .env.example .env   # ajusta VITE_APP_URL
npm run dev            # http://localhost:5173
npm run build          # tsc + vite build → dist/
npm run preview        # sirve dist/
npm run lint           # oxlint
npm test               # vitest
npm run format         # prettier
```

## Variables de entorno
| Variable | Uso | Default |
|---|---|---|
| `VITE_APP_URL` | URL base de la app Flutter web | `http://localhost:5000` |
| `VITE_APP_HASH_ROUTING` | `true` → enlaces `/#/auth/...` (estrategia por defecto de Flutter web) | `true` |
| `VITE_CONTACT_EMAIL` | Contacto del plan Empresa | `contacto@rootorg.app` |

Para probar los CTAs localmente: `flutter run -d web-server --web-port 5000` en `root-org-frontend`.

## Estructura
```
src/
  sections/          una sección de la página por archivo, en el orden de App.tsx
  components/ui      Button, Badge, Section, SectionHeading, Accordion, ThemeToggle, LanguageSwitcher, BrandLogo
  components/motion  Reveal / Stagger (aparición al hacer scroll), CountUp
  components/mockups UI de la app recreada en HTML/SVG (dashboard, POS, móvil, árbol organizacional)
  data/              features.ts, pricing.ts (precios y límites)
  i18n/locales       es.json / en.json — TODO el texto visible
  styles/globals.css tokens de color (claro/oscuro) copiados del design system Flutter
```

## Editar contenido
- **Textos**: `src/i18n/locales/{es,en}.json` (mantén ambas claves sincronizadas).
- **Precios/planes**: `src/data/pricing.ts` (valores) + `pricing.plans.*` en los JSON (textos).
- **Testimonios**: son ilustrativos (la página lo indica). Reemplázalos por reales y quita `testimonials.note`.
- **Colores**: `src/styles/globals.css`. Son espejo de
  `root-org-frontend/lib/core/design_system/colors/app_palette.dart`; si cambian allí, cámbialos aquí.
