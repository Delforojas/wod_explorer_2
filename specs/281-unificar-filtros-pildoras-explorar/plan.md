# Plan 281
1. `useHistory.ts` / `HistoryView.Types.ts` / `HistoryPage.tsx`: `modeCounts` derivado.
2. `HistoryView.tsx`: píldoras `.wod-filter*`; se elimina el resumen.
3. CSS: modificadores de punto en `wod.css`; en `history.css` se retiran overrides del control segmentado y `.history-stats`; en `my-exercise-results.css` acento del título y alineación de «+ Registrar» (eyebrow con `line-height` fijo para un margen determinista).
4. `NavigationLinks.tsx`: título con acento.
5. Tests: píldoras, contadores, sin resumen, título (Diario y Récords), `modeCounts` en el hook.
6. Verificación: lint, test, build, `git diff --check`.
Trazabilidad: Issue → spec → plan → tasks → verificación.
