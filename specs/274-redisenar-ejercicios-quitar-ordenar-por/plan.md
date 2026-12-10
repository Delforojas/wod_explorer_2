# Plan 274
1. `ExercisesList.tsx`: nuevo marcado `exercise-catalog-*`, mapas de etiquetas de presentación (con fallback), eliminación de la ordenación.
2. `exercise.css`: eliminar `.exercise-sort*`; añadir bloque `exercise-catalog-*` (móvil, tablet, escritorio, hover, reduced-motion). El botón «Registrar» repite sus estados `:hover/:focus/:active` con mayor especificidad porque `my-wods.css` se carga después.
3. `ExercisesList.test.tsx`: quitar los 2 tests de ordenación; ajustar textos (categorías/medidas en español, contador de caracteres oculto con 0); añadir tests de ausencia de «Ordenar por», etiquetas con fallback y contador solo para lectores.
4. Verificación: lint, test, build, `git diff --check`; revisión de alcance.
Trazabilidad: Issue → spec → plan → tasks → verificación.
