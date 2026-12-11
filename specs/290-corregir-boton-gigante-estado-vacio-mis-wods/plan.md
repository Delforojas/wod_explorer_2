# Plan 290

## Enfoque técnico

1. CSS: ampliar `.my-wods-page .my-wods-empty-cta` con `flex: none; height: auto; min-height: 52px; padding: 0 28px` (mismo selector y posterior al `min-height: 48px` de `.my-wods-page .my-wods-nav-link`); ajustar tarjeta, icono, título, texto, pasos y enlace secundario a los valores de la Issue; estilo del `span` del `h1`.
2. `MyWodsList.tsx`: `h1` con `<span>`, `<nav>` condicionado a `wods.length > 0`, texto «resultados».
3. Test: aserciones del estado vacío (sin `/my-wod-results`, un único `/create-wod`, «resultados», sin «marcas») y del `h1` con `<span>WODs</span>` en la lista.

## Componentes afectados

`my-wods.css`, `MyWodsList.tsx`, `myWodsPresentation.test.tsx`.

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; manual en dispositivo.

## Trazabilidad

Issue #290 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
