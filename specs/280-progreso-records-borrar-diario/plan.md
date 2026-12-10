# Plan 280
1. Récords: `MyExerciseResultsPage` (mode inicial `best`) y `MyExerciseResultsView` (sin selector; siempre `personalBests`; vacío con CTA); se retiran los estilos del selector bajo `.benchmarks-page`.
2. Borrado: `useHistory.ts` (patrón de `MyExerciseResultsPage.handleDelete`), `HistoryView.Types.ts`, `HistoryPage.tsx` y `HistoryView.tsx` (pie con hora + papelera, error).
3. CSS: `.progress-register` oculto en móvil (`my-exercise-results.css`); pie de tarjeta del Diario y error de borrado (`history.css`).
4. Tests: Récords (selector ausente, récords siempre, vacío con CTA), `useHistory` (confirmar/cancelar/fallo/bloqueo concurrente) y `HistoryView` (papelera, `aria-busy`, alerta, clic).
5. Verificación: lint, test, build, `git diff --check`.
Trazabilidad: Issue → spec → plan → tasks → verificación.
