# Tasks 280
- [x] T1 `MyExerciseResultsPage.tsx`: `mode` inicial `"best"`.
- [x] T2 `MyExerciseResultsView.tsx`: sin selector; siempre récords (lista, carga, error, vacío con CTA); resumen y buscador intactos.
- [x] T3 `useHistory.ts`, `HistoryView.Types.ts`, `HistoryPage.tsx`: `onDeleteEntry`, `deletingEntryKey`, `deleteError` (patrón de Récords).
- [x] T4 `HistoryView.tsx`: papelera en el pie de cada tarjeta y error de borrado con `role="alert"`.
- [x] T5 CSS: `.progress-register` oculto < 900 px; pie de la tarjeta del Diario; error de borrado; se retiran estilos del selector eliminado.
- [x] T6 Tests: Récords, `useHistory` (6 casos de borrado), `HistoryView` (4 casos).
- [x] T7 Verificación automática.
- [ ] T8 Revisión visual a 360/390/430 px, tablet y escritorio: sin «+ Registrar» en móvil ni hueco en la cabecera, presente en ≥ 900 px; papelera ≥ 44 px en el pie. Pendiente: requiere navegador.

## Verificación y Change Review
- `npm run lint` exit 0; `npm run build` exit 0; `git diff --check` exit 0.
- `npm run test`: 239 pasan, 2 fallan (`LegalView`, `PrivacyView`), preexistentes y fuera de alcance por decisión del usuario.
- Solo se modificaron archivos de la tabla; backend, APIs, rutas, `exerciseResultsMode.ts`, `exerciseResultsFilter.ts`, `historyPresentation.ts` y `PersonalBestsView.tsx` intactos. Sin archivos nuevos fuera de `specs/` y `.workflow/`.
- Tests actualizados a propósito: los del selector «All Scores / Personal Records» y sus mensajes (eliminados).
- Change Review Guard: PASS.
