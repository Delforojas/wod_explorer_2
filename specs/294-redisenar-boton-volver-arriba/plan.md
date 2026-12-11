# Plan 294

## Enfoque técnico

1. `ScrollToTopButton.tsx`: dejar solo el SVG de la flecha dentro del botón.
2. `scroll-to-top.css`: reescribir con el diseño nuevo (reposo, hover con puntero fino, `:active`, foco, entrada y movimiento reducido).
3. `footer.css`: `padding-right: 72px` en la fila inferior desde 900 px.

## Componentes afectados

`ScrollToTopButton.tsx`, `scroll-to-top.css`, `footer.css`.

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; manual en escritorio y móvil.

## Trazabilidad

Issue #294 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
