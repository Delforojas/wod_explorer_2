# Plan 282
1. `resultPresentation.ts`: `formatShortResultDate` y `formatReps` (funciones nuevas; las existentes no se tocan salvo usar `formatReps` en AMRAP y progreso).
2. `historyPresentation.ts` y `ExerciseResultCard.tsx`: `formatReps`; la tarjeta usa el pie común y se elimina su `formatDate` interno.
3. `HistoryView.tsx` y `PersonalBestsView.tsx`: pie `.progress-date`; se retiran `formatEntryTime`, `ClockIcon` local y el texto `sr-only` (la fecha completa va en `title`).
4. CSS: `.progress-date` común; se retiran `.history-entry-time` y `.history-sr-only`, que dejan de usarse. La clase basta para ganar a la regla `time` global (especificidad), por lo que `history.css` no necesita un override adicional.
5. Tests: formatos de fecha (con `now` fijo, medianoche), `formatReps`, líneas de ejercicio y WOD, y las tres vistas.
6. Verificación: lint, test, build, `git diff --check`.
Trazabilidad: Issue → spec → plan → tasks → verificación.
