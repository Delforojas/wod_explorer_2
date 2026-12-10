# Tasks 279
- [x] T1 `navigation.ts`: `activePaths`, `progressNavigation`, único «Progreso» en dock, barra lateral y navegación personal.
- [x] T2 `NavigationLinks.tsx`: activo por `activePaths` (`aria-current="page"`) y `ProgressHeader` (cabecera, «+ Registrar» con teclado/Escape/clic fuera, pestañas).
- [x] T3 `DesktopNavigation.tsx`: vista previa bloqueada «Mis WODs» + «Progreso».
- [x] T4 `HistoryView.tsx` y `MyExerciseResultsView.tsx`: cabecera común; se elimina la propia y «+ Add Score».
- [x] T5 `PersonalBestsView.tsx`: rediseño (grupos por `origin`, sin «Versión ID», vacío guiado, carga/error en tarjeta).
- [x] T6 CSS: `progress-*` en `my-exercise-results.css`; `.personal-bests-page` en `history.css`; reglas de cabecera/CTA propios sin uso retiradas.
- [x] T7 Tests: `NavigationPlacement` (Progreso, activo en 3 rutas, bloqueado), Historial/Récords (h1, pestañas, `aria-current`), menú «+ Registrar» (jsdom), Benchmarks (en `myExerciseResultsPresentation.test.tsx`, sin archivo nuevo).
- [x] T8 Verificación automática.
- [ ] T9 Revisión visual a 360/390/430 px, tablet y 1280–1920 px; sin saltos de cabecera/pestañas entre las 3 rutas; menú «+ Registrar»; reduced-motion. Pendiente: requiere navegador.

## Verificación y Change Review
- `npm run lint` exit 0; `npm run build` exit 0; `git diff --check` exit 0.
- `npm run test`: 233 pasan, 2 fallan (`LegalView`, `PrivacyView`), preexistentes y fuera de alcance por decisión del usuario.
- Solo se modificaron los archivos de la Issue; `App.tsx`, hooks, API, esquemas, tipos, `historyPresentation.ts`, `resultPresentation.ts`, filtros/modos y backend intactos. Sin archivos ni rutas nuevos.
- Tests actualizados a propósito (cabecera propia y «+ Add Score» eliminados; Benchmarks/Historial de la navegación sustituidos por «Progreso»).
- Change Review Guard: PASS.
