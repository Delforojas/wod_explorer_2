# Spec 281 — Filtros con las píldoras de Explorar WODs; control segmentado solo para navegar

## Objetivo
Una regla por función: **navegar** entre secciones con el control segmentado (`.progress-tabs`) y **filtrar** con las píldoras `.wod-filter*` de Explorar WODs. El filtro «Todos / WODs / Ejercicios» del Diario pasa a píldoras.

## Alcance
Solo los archivos de la Issue (dependencia #280, ya en `main`). Sin backend, APIs, rutas ni funciones de filtrado (`filterHistoryEntries`, `normalizeHistoryResults`, `historyPresentation.ts`). Explorar WODs no cambia.

## Comportamiento
- **Diario:** `div.wod-filter[role=group][aria-label="Tipo de actividad"]` con `button.wod-filter-option[aria-pressed]` (mismo `onModeChange`), `span.wod-filter-dot--all|wod|exercise` (`aria-hidden`), `span.wod-filter-label` y `span.wod-filter-count`. Mismas clases que Explorar WODs, sin copiar CSS; solo se añaden en `wod.css` `.wod-filter-dot--wod` (naranja) y `--exercise` (turquesa), con comentario de patrón común.
- **Contadores:** `useHistory` expone `modeCounts: Record<HistoryMode, number>` derivado de `filterHistoryEntries(todas, "ALL", appliedFilters)` contando por `kind`; respetan las fechas aplicadas y no dependen del tipo elegido. Valor de solo lectura: no cambia carga, filtrado ni borrado.
- **Sin resumen duplicado:** se elimina `.history-stats` y «Según los filtros activos» del Diario; Récords conserva su resumen.
- **Toolbar:** píldoras a la izquierda y fechas a la derecha en escritorio; en móvil, píldoras en una fila a todo el ancho (ajuste existente de `.wod-filter`) y fechas debajo.
- **Cabecera de Progreso:** `<h1>Tu <span>progreso.</span></h1>` con acento `--color-orange-500`; «+ Registrar» alineado con la línea del título en ≥ 900 px (oculto en móvil, #280).

## Criterios de aceptación
Los de la Issue #281. Automáticos: lint/test/build. Manuales: 360/390/430 px, tablet y escritorio; píldoras idénticas a Explorar WODs; «+ Registrar» alineado con el título.
