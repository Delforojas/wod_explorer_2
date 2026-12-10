# Spec 284 — Integrar el header con la barra de estado del iPhone

## Objetivo
Un único color de cabecera, `#0b0b0c`, en la barra de estado (Safari/Chrome), el header móvil y la app instalada, para que el header parezca llegar hasta arriba de la pantalla y no haya franja azulada (`#030712`).

## Alcance (solo archivos existentes)
`frontend/index.html`, `frontend/vite.config.ts`, `frontend/src/styles/tokens.css`, `frontend/src/styles/navigation.css`. Sin lógica, backend, rutas ni comportamiento del header (sticky, scroll, menús). No cambia `--color-background-50` (lo usan `--color-sidebar-background` y `--color-mobile-nav-background`). La barra lateral de escritorio (≥ 900 px, `#000`) no cambia.

## Cambios
- `index.html`: `<meta name="theme-color" content="#0b0b0c">`, viewport con `viewport-fit=cover`, `apple-mobile-web-app-capable=yes` y `apple-mobile-web-app-status-bar-style=black-translucent`.
- `vite.config.ts`: `theme_color` y `background_color` del manifiesto en `#0b0b0c`.
- `tokens.css`: `--color-bg: #000000` (antes alias de `--color-background-50`): `html`, `body` y `:root` y el rebote del scroll dejan de verse azulados.
- `navigation.css`: `.site-navbar` móvil con fondo opaco `#0b0b0c`, sin `backdrop-filter`, con `padding-top: env(safe-area-inset-top)` y `padding-left/right: env(safe-area-inset-left/right)` (notch en horizontal). La regla de escritorio añade `padding: 0` para no heredar esos rellenos.

## Notas
Una app ya instalada debe eliminarse, volver a añadirse a la pantalla de inicio y vaciar los datos del sitio (caché de la PWA) para usar el nuevo manifiesto y las nuevas meta.

## Criterios de aceptación
Los de la Issue #284. Automáticos: lint/test/build (el build verifica el manifiesto y el `index.html` generados). Manuales (iPhone): sin franja azulada en Safari y en la app instalada, vertical y horizontal; logo y avatar bajo la hora sin solaparse; nada bajo el notch.
