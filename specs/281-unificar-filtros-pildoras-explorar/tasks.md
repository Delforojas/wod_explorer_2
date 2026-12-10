# Tasks 281
- [x] T1 `useHistory.ts`, `HistoryView.Types.ts`, `HistoryPage.tsx`: `modeCounts`.
- [x] T2 `HistoryView.tsx`: píldoras `.wod-filter*`; resumen y nota eliminados.
- [x] T3 `wod.css`: `.wod-filter-dot--wod` y `--exercise`. `history.css`: overrides y `.history-stats` retirados (toolbar sin cambios de layout).
- [x] T4 `NavigationLinks.tsx` y `my-exercise-results.css`: título «Tu progreso.» con acento y «+ Registrar» alineado.
- [x] T5 Tests: `HistoryView`, `useHistory` (2 casos de `modeCounts`), `myExerciseResultsPresentation`.
- [x] T6 Verificación automática.
- [ ] T7 Revisión visual a 360/390/430 px, tablet y escritorio: píldoras idénticas a Explorar WODs, Explorar WODs sin cambios, «+ Registrar» alineado con la línea del `h1` (margen calculado, a confirmar a ojo). Pendiente: requiere navegador.

## Verificación y Change Review
- Resultados registrados al cierre en el informe de entrega (lint, test, build, `git diff --check`).
- Solo archivos de la tabla; `historyPresentation.ts`, APIs, rutas y backend intactos; sin archivos nuevos fuera de `specs/` y `.workflow/`.
- Tests actualizados a propósito: clases del control segmentado, resumen `history-stats` y `<h1>Progreso</h1>`.
