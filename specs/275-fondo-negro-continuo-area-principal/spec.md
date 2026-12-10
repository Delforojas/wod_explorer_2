# Spec 275 — Fondo negro continuo en el área principal

## Objetivo
Un único fondo `#000` en toda la zona de contenido, sin panel gris `#080808`. El `main` y la cuadrícula de puntos ocupan todo el ancho a la derecha de la barra lateral; el contenido sigue centrado con máximo 1280 px.

## Alcance
Solo `frontend/src/styles/layout.css` (más `specs/` y `.workflow/`). `AppLayout.tsx`, `PulsarGridBackground.tsx` y `div.app-main-content` sin cambios; contenedores de cada página sin tocar. Sin archivos nuevos ni lógica.

## Cambios
- `.app-main`: sin `background-color: #080808`, `max-width` ni `margin: 0 auto` (`background: transparent`); se mantienen `position`, `display:flex`, `flex-direction`, `flex`, `padding` por media query y el hueco del dock.
- `.app-main-content`: `max-width: 1280px` y `margin-inline: auto`; se mantienen `position: relative`, `z-index: 1`, flex, `width: 100%`, `min-width: 0`.
- `@media (max-width: 599px)`: se elimina el `max-width: none` redundante de `.app-main`.

## Criterios de aceptación
Los de la Issue #275. Automáticos: lint/test/build. Manuales: 1024/1280/1480/1920 px y móvil 360–430 px sin panel gris, bandas ni cortes; contenido centrado con máx. 1280 px; sin scroll horizontal; el ratón del canvas alineado.
