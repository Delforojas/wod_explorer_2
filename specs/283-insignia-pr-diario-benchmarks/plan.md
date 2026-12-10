# Plan 283
1. `useHistory.ts`, `HistoryView.Types.ts`, `HistoryPage.tsx`: `personalBestKeys` con carga tolerante a fallos y recarga tras borrar.
2. `HistoryView.tsx` y `PersonalBestsView.tsx`: `PersonalBestBadge`; clase `history-entry--pr`.
3. `history.css`: píldora ámbar común, tarjeta PR (borde, brillo y hover), cabecera de la tarjeta a todo el ancho para alinear la insignia a la derecha; se retira `.personal-best-badge*`.
4. Tests: `useHistory` (claves, fallo silencioso, recarga tras borrar, sin recarga si falla o se cancela), `HistoryView` (con y sin PR), Benchmarks («PR» en lugar de «Mejor marca»).
5. Verificación: lint, test, build, `git diff --check`.
Trazabilidad: Issue → spec → plan → tasks → verificación.
