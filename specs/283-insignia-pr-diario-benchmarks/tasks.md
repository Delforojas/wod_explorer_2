# Tasks 283
- [x] T1 `useHistory.ts`, `HistoryView.Types.ts`, `HistoryPage.tsx`: `personalBestKeys`.
- [x] T2 `HistoryView.tsx`: `PersonalBestBadge` y `history-entry--pr`.
- [x] T3 `PersonalBestsView.tsx`: `PersonalBestBadge` en lugar de «Mejor marca».
- [x] T4 `history.css`: píldora y tarjeta PR; `.personal-best-badge*` eliminado.
- [x] T5 Tests: `useHistory` (4), `HistoryView` (3), Benchmarks (actualizado).
- [x] T6 Verificación automática.
- [ ] T7 Revisión visual a 360/390/430 px, tablet y escritorio: insignia a la derecha de la cabecera sin desbordar con nombres largos, borde ámbar y hover. Pendiente: requiere navegador.

## Verificación y Change Review
- Resultados de lint/test/build/`git diff --check` en el informe de entrega.
- Solo archivos de la tabla; APIs, rutas, backend, `PersonalBestBadge` y el resto del hook intactos; sin archivos nuevos fuera de `specs/` y `.workflow/`.
