# Tasks 288

- [x] T1. Rediseñar `ExerciseSelector` (buscador con lista visible, tarjeta con «Cambiar», textos en español). Depende de: ninguna.
- [x] T2. Rediseñar `ExerciseResultFields` (− / +, unidades, minutos y segundos). Depende de: ninguna.
- [x] T3. Reestructurar `ExerciseResultForm` en 3 pasos con fecha, resumen y botón. Depende de: T1, T2.
- [x] T4. Cabecera y carga en `RegisterExerciseResultView`. Depende de: T3.
- [x] T5. Reescribir los cuatro CSS de la vista y eliminar reglas sin uso. Depende de: T1-T4.
- [x] T6. Ejecutar lint, test, build y `git diff --check`; prueba temporal en jsdom del flujo (sin dejar archivos). Depende de: T1-T5.
- [ ] T7. Validación manual en 360/390/430 px, tablet, escritorio e iPhone. Depende de: T6. Pendiente de dispositivo/navegador.

## Ampliación: redirección al Diario y vocabulario

- [x] T8. Redirigir a `/history` tras guardar y cambiar los textos de éxito y error en `RegisterExerciseResultPage.tsx`. Depende de: ninguna.
- [x] T9. Cambiar antetítulo, `<h1>` y botón a «resultado» en la vista. Depende de: ninguna.
- [x] T10. Comprobar que ningún test busca los textos o la ruta anteriores; ejecutar lint, test, build y `git diff --check`. Depende de: T8, T9.
- [ ] T11. Validación manual: mensaje de éxito y llegada a `/history` con el resultado en «Hoy» (PR solo si es récord). Depende de: T10. Pendiente de navegador.
