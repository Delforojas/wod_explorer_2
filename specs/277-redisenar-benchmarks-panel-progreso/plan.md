# Plan 277
1. `MyExerciseResultsView.tsx`: clase `benchmarks-page`, cabecera con CTA, resumen calculado con las props, barra de herramientas (modo + búsqueda), estados vacíos guiados. Se conservan textos, clases y `aria-label` que fijan los tests.
2. `my-exercise-results.css`: bloque nuevo, todos los selectores bajo `.benchmarks-page` o con prefijo `benchmarks-*`; `:has()` para el récord personal; reduced-motion.
3. `myExerciseResultsPresentation.test.tsx`: tests nuevos (clase `benchmarks-page`, resumen, resumen oculto, vacío guiado, vacío de Personal Records). Los existentes no se modifican.
4. Verificación: lint, test, build, `git diff --check`; revisión de alcance (Historial intacto).
Trazabilidad: Issue → spec → plan → tasks → verificación.
