# Plan 276
1. `MyWodsList.tsx`: marcado nuevo con iconos SVG inline, mapa de presentación de tipos con fallback, estado vacío guiado; props, callbacks y ordenación sin cambios. El encabezado de la barra de lista es un `<p>` (no `h2`) para no alterar los `heading level 2` que prueba `MyWodsPage.test.tsx`.
2. `my-wods.css`: restyling in situ del bloque `.my-wods-sort` (píldora, 16 px de texto); bloque nuevo anidado bajo `.my-wods-page`; eliminar reglas móviles ya obsoletas (`.my-wods-sort` en columna, `.wod-header .wod-count`).
3. `myWodsPresentation.test.tsx`: «For Time» en lugar de `FOR_TIME`; tests nuevos de estado vacío (`/create-wod`, `/wods`, pasos), tipos legibles/fallback.
4. Verificación: lint, test, build, `git diff --check`; revisión de alcance.
Trazabilidad: Issue → spec → plan → tasks → verificación.
