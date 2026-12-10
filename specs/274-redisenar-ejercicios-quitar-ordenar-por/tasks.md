# Tasks 274
- [x] T1 `ExercisesList.tsx`: marcado nuevo, mapas de etiquetas en español con fallback, eliminar `.exercise-sort`, estado `sort`, `sortExercises` y su import.
- [x] T2 `exercise.css`: eliminar `.exercise-sort*`; estilos `exercise-catalog-*` (móvil, tablet, escritorio, hover, reduced-motion, estado vacío, contador y etiqueta ocultos visualmente).
- [x] T3 `ExercisesList.test.tsx`: quitar los 2 tests de ordenación; ajustar textos; tests nuevos (sin «Ordenar por» y orden de la API, etiquetas y fallback, contador solo para lectores).
- [x] T4 Verificación automática en alcance (ver abajo).
- [ ] T5 Revisión visual a 360, 390 y 430 px, tablet y escritorio, sin scroll horizontal; hover y reduced-motion. Pendiente: requiere navegador.

## Verificación y Change Review (fases 7–9)
- `npm run lint`: exit 0. `npm run build`: exit 0. `git diff --check`: exit 0.
- `npm run test`: 210 pasan, 2 fallan: `LegalView.test.tsx` y `PrivacyView.test.tsx` (commit `8f3c85e`), preexistentes, ajenos y declarados por el usuario como fuera de alcance (issues aparte).
- Diffs: solo `ExercisesList.tsx`, `exercise.css`, `ExercisesList.test.tsx`. `exerciseFilters.ts`, `exerciseFilters.test.ts`, `ExercisesView.tsx`, API y rutas intactos. Sin archivos nuevos fuera de `specs/` y `.workflow/`.
- Decisión de implementación: `my-wods.css` se carga después de `exercise.css` y define `.catalog-register-action:hover` con la misma especificidad que `.exercise-catalog-card .exercise-catalog-register`; se repiten `:hover/:focus/:active` con tres clases para que el botón naranja no se oscurezca.
- Change Review Guard: PASS.
