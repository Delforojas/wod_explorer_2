# Plan 296

## Enfoque técnico

1. `WodDetail.tsx`: marcado nuevo, `getRepScheme` (pura) y `formatItemWeight`, filtro SVG de tiza en línea, botón de icono para copiar y lista de esquema o lista normal según el resultado.
2. `wod-detail.css`: reescrito (página, cabecera, fila de modalidad, tiza, reglas y CTA móvil/escritorio); se elimina lo que deja de usarse.
3. `index.html`: añadir `family=Caveat:wght@600;700` a la URL de Google Fonts existente.
4. `WodDetail.test.tsx`: casos nuevos (Annie, Fran, caídas a lista, «Time cap —»).

## Componentes afectados

Ver `spec.md` (Alcance).

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; manual en móvil y escritorio.

## Trazabilidad

Issue #296 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
