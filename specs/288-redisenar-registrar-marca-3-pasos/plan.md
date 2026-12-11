# Plan 288

## Enfoque técnico

1. `ExerciseSelector`: sin ejercicio, buscador y `listbox` siempre visibles (`aria-expanded="true"`); con ejercicio, tarjeta y «Cambiar» (`onExerciseChange("")` + foco). Mapas locales de categoría (etiqueta y tono) y de medición.
2. `ExerciseResultFields`: componente interno `StepperField` con texto en edición (conserva «52,») y resincronización cuando cambia el valor desde fuera; el tiempo se reparte en minutos y segundos sobre la prop `durationSeconds`.
3. `ExerciseResultForm`: pasos como `section`, estado local `dateMode` (solo presentación), fechas `YYYY-MM-DDTHH:mm` en hora local, resumen con `formatReps`/`formatWodResultTime` ya existentes y avisos junto al botón.
4. `RegisterExerciseResultView`: cabecera nueva; la carga se mantiene.
5. CSS: prefijos `mark-*` en `register-exercise-result.css`, `exercise-result-form.css` y `exercise-result-fields.css`; `exercise-selector.css` reescrito. Se reutilizan las píldoras `.wod-filter*` de Explorar WODs para el paso 3. Se eliminan las reglas del diseño anterior.

## Componentes afectados

- `frontend/src/views/register-exercise-result/RegisterExerciseResultView.tsx`
- `frontend/src/views/register-exercise-result/components/{ExerciseResultForm,ExerciseSelector,ExerciseResultFields}.tsx`
- `frontend/src/styles/{register-exercise-result,exercise-result-form,exercise-selector,exercise-result-fields}.css`

## Dependencias

Píldoras `.wod-filter*` (#281), `formatReps`/`formatWodResultTime` (`resultPresentation.ts`), tokens de color/espaciado existentes.

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; manual en dispositivo (ver `spec.md`).

## Trazabilidad

Issue #288 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.

## Ampliación: redirección al Diario y vocabulario

1. `RegisterExerciseResultPage.tsx`: `navigate("/history", { replace: true })` dentro del mismo `setTimeout`; textos de éxito y error. Nada más del archivo cambia.
2. `RegisterExerciseResultView.tsx` y `ExerciseResultForm.tsx`: antetítulo, `<h1>` y botón con «resultado».
3. Verificación: `npm run lint`, `npm run test`, `npm run build`, `git diff --check`, búsqueda de «marca» en la vista y la página; manual de la redirección (ver `spec.md`).
