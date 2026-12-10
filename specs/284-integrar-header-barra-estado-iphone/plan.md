# Plan 284
1. `index.html`: meta `theme-color`, `viewport-fit=cover` y meta de Apple.
2. `vite.config.ts`: colores del manifiesto PWA.
3. `tokens.css`: `--color-bg` a `#000000`.
4. `navigation.css`: header móvil opaco con safe areas; reset de relleno en la barra lateral de escritorio; se elimina el `backdrop-filter` del header (el del escritorio ya era `none`).
5. Verificación: lint, test, build, `git diff --check`, e inspección de `dist/index.html` y `dist/manifest.webmanifest`. La comprobación en iPhone es manual.
Trazabilidad: Issue → spec → plan → tasks → verificación.
