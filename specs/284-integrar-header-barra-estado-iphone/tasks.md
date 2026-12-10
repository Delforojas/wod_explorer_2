# Tasks 284
- [x] T1 `index.html`: `theme-color`, `viewport-fit=cover`, meta de Apple.
- [x] T2 `vite.config.ts`: `theme_color` y `background_color` `#0b0b0c`.
- [x] T3 `tokens.css`: `--color-bg: #000000` (`--color-background-50` intacto).
- [x] T4 `navigation.css`: header móvil opaco con `env(safe-area-inset-*)`; escritorio sin cambios (`padding: 0`).
- [x] T5 Verificación automática (lint, test, build; `dist/index.html` y `dist/manifest.webmanifest` con `#0b0b0c`).
- [ ] T6 Comprobación en iPhone (Safari y app instalada, vertical y horizontal): sin franja azulada, logo y avatar bajo la hora, nada bajo el notch. Pendiente: requiere dispositivo; reinstalar la app y vaciar datos del sitio.

## Verificación y Change Review
- Resultados de lint/test/build/`git diff --check` en el informe de entrega.
- Solo los 4 archivos de la tabla; sin archivos nuevos fuera de `specs/` y `.workflow/`. No se añaden tests: es configuración y CSS sin lógica, y ningún test existente cubre estos archivos.
