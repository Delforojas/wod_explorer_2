# Plan 291

## Enfoque técnico

1. Ampliar el bloque `@media (min-width: 900px) and (hover: hover) and (pointer: fine)` de `navigation.css` con reglas `.site-navbar:is(:hover, :has(:focus-visible)) …` según la tabla de `spec.md`.
2. Añadir un bloque `@media (min-width: 900px) and (prefers-reduced-motion: no-preference)` con las transiciones, conservando las propiedades ya animadas (`transform`, `box-shadow`).
3. Sin tocar marcado ni lógica.

## Componentes afectados

`frontend/src/styles/navigation.css`.

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; manual en escritorio (ver `spec.md`).

## Trazabilidad

Issue #291 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
