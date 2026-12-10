# Tasks 282
- [x] T1 `resultPresentation.ts`: `formatShortResultDate`, `formatReps`; AMRAP y progreso con `formatReps`.
- [x] T2 `historyPresentation.ts`: `formatReps` en `getExerciseResultLines`.
- [x] T3 `ExerciseResultCard.tsx`, `HistoryView.tsx`, `PersonalBestsView.tsx`: pie `.progress-date` (`dateTime`, `title`, reloj).
- [x] T4 CSS: `.progress-date` común; retirados `.history-entry-time` y `.history-sr-only`.
- [x] T5 Tests: formatos de fecha y reps, líneas de ejercicio/WOD, tarjetas de Récords, Diario y Benchmarks.
- [x] T6 Verificación automática.
- [ ] T7 Revisión visual del pie en las tres pestañas (360/390/430 px, escritorio) y comprobación de que Benchmarks ya no usa monoespaciada. Pendiente: requiere navegador.

## Verificación y Change Review
- Resultados de lint/test/build/`git diff --check` en el informe de entrega.
- Solo archivos de la tabla; `formatWodResultDate`, `base.css`, Inicio y `WodResultCard` intactos; sin archivos nuevos fuera de `specs/` y `.workflow/`.
