# Plan 289

## Enfoque técnico

1. `WodResultSelected`: tarjeta con «Cambiar» y dos componentes de presentación exportados (`WodModalityBadge`, `WodTimeCap`) para no duplicar las etiquetas de modalidad ni el formato del time cap.
2. `WodResultForm`: selector de WOD interno (combobox con lista a la vista, mismo patrón que `ExerciseSelector` de #288), pasos como `section`, estado local `dateMode` (solo presentación), fechas `YYYY-MM-DDTHH:mm` en hora local y resumen con `formatReps`/`formatWodResultTime` ya existentes.
3. `ForTimeResultFields`: componentes internos `WodStepperField` (exportado) y `DurationFields` (minutos y segundos sobre el texto en segundos del formulario). `AmrapResultFields` reutiliza `WodStepperField`; no se crean archivos y la Issue no permite tocar los componentes de #288, por lo que el campo con − / + se replica aquí con los mismos valores.
4. `RegisterWodResultView`: cabecera nueva, estado vacío y carga; el error se muestra en la vista solo si no hay WODs (con WODs lo pinta el formulario junto al botón).
5. CSS: prefijo `wr-*` en los seis archivos, con los valores de #288; se reutilizan las píldoras `.wod-filter*` de Explorar WODs para los interruptores y la fecha.
6. `RegisterWodResultPage`: solo `navigate("/history", { replace: true })`.

## Componentes afectados

- `frontend/src/views/wod-results/RegisterWodResultView.tsx`
- `frontend/src/views/wod-results/components/{WodResultForm,WodResultSelected,ForTimeResultFields,AmrapResultFields,EmomResultFields}.tsx`
- `frontend/src/styles/{register-wod-result,wod-result-form,wod-result-selected,for-time-result-fields,amrap-result-fields,emom-result-fields}.css`
- `frontend/src/pages/RegisterWodResultPage.tsx` (solo la redirección)

## Dependencias

#288 (ya en `main`), #281 (píldoras `.wod-filter*`), `formatReps`/`formatWodResultTime`.

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; manual en dispositivo (ver `spec.md`).

## Trazabilidad

Issue #289 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
