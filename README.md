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
| `VITE_CONTACT_EMAIL` | Contacto del plan Empresarial y planes a medida | `contacto@rootorg.app` |
| `VITE_WHATSAPP_NUMBER` | Número del botón de WhatsApp (indicativo y número, solo dígitos) | `573015174759` |
| `VITE_API_URL` | URL de root-org-backend (opiniones y contador de visitas) | `http://localhost:8080` |

`npm run build` usa `.env.production`: la app en `https://app.rootorg-inventory.com` y el backend en `https://api.rootorg-inventory.com`. El backend debe tener el dominio de la landing en `LANDING_ORIGINS` (CORS).

Para probar los CTAs localmente: `flutter run -d web-server --web-port 5000` en `root-org-frontend`.

## Estructura
```
src/
  sections/          una sección de la página por archivo, en el orden de App.tsx
  components/ui      Button, Badge, Section, SectionHeading, Accordion, ThemeToggle, LanguageSwitcher, BrandLogo
  components/motion  Reveal / Stagger (aparición al hacer scroll), CountUp
  components/mockups UI de la app recreada en HTML/SVG (dashboard, POS, móvil, árbol organizacional)
  data/              clips.ts (videos de la app), pricing.ts (precios y límites)
  i18n/locales       es.json / en.json — TODO el texto visible
  styles/globals.css tokens de color (claro/oscuro) copiados del design system Flutter
```

## Editar contenido
- **Videos de la app**: están en `public/clips/` y se declaran en `src/data/clips.ts`: el de la portada (`heroClip`, letreros en `hero.steps`; con `null` se ve la maqueta) y los de cada pestaña de "Qué hace" (`featureClips`, letreros en `features.tabs.*.steps`). Cada uno tiene cuatro archivos con los mismos tiempos (`nombre`, `nombre-celular` y los dos con `-oscura`), en `.mp4` y con su primer cuadro en `.jpg`.
- **Textos**: `src/i18n/locales/{es,en}.json` (mantén ambas claves sincronizadas).
- **Planes**: `src/data/pricing.ts` (límites y, cuando existan, precios; `monthly: null` oculta el precio) + `pricing.plans.*` en los JSON (textos). Espejo de `root-org-backend/docs/03-platform/03-requisitos/planes.md`.
- **Opiniones**: no se escriben aquí. La sección `Reviews` lee `GET /api/v1/public/reviews` del backend; solo opina quien inicia sesión con una cuenta activa en una organización activa (`core/ProductReview`). Se publican todas, sin selección. Mientras no haya ninguna, la sección no se ve (`useReviews`); el enlace `/#reviews` la abre igual, para pedirle a un cliente la suya. El backend debe tener el origen del landing en `LANDING_ORIGINS` (CORS).
- **Contador de visitas**: propio, sin cookies ni herramientas de terceros. `useSiteEvents` avisa al backend (`POST /api/v1/public/site-events`, `core/SiteVisits`) la visita, la llegada a los planes y los clics en "Probar gratis" y WhatsApp. Para saber el origen, compartir `https://rootorg-inventory.com/?de=instagram` en Instagram y `?de=qr` en los códigos QR. Recargar no cuenta y las páginas legales tampoco. Para no contar las visitas propias, abrir una vez `/?mis-visitas=no` en cada navegador (`=si` lo deshace).
- **Colores**: `src/styles/globals.css`. Son espejo de
  `root-org-frontend/lib/core/design_system/colors/app_palette.dart`; si cambian allí, cámbialos aquí.
