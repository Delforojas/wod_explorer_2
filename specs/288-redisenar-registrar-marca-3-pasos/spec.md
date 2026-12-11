# Spec 288 - Rediseñar Registrar marca en 3 pasos

## Objetivo

Registrar una marca de ejercicio (`/exercise-results/new`) en tres pasos claros (Ejercicio → Resultado → Cuándo), con cifras grandes y fáciles de ajustar, la fecha resuelta con un toque y la confirmación de lo que se va a guardar. Diseño aprobado: artboard «Registrar marca – móvil (propuesta)» (`RegisterMarkMobile.dc.html`).

## Alcance

- `RegisterExerciseResultView.tsx`: enlace «‹ Récords», antetítulo «Nueva marca» y `<h1>` «Registra tu *marca.*» (textos sustituidos en la ampliación: «Nuevo resultado» / «¿Qué has hecho *hoy?*»); estado de carga con el estilo nuevo.
- `ExerciseResultForm.tsx`: tres pasos (`section` + `aria-labelledby`), pasos 2 y 3 atenuados sin ejercicio, paso 3 con píldoras Hoy/Ayer/Otra fecha, resumen «Vas a guardar», botón «Guardar marca»/«Guardando…» (en la ampliación: «Guardar resultado») y avisos (`role="alert"`/`role="status"`) junto al botón.
- `ExerciseSelector.tsx`: sin ejercicio, buscador de 52 px y lista a la vista (Sugeridos / «N resultados») con combobox accesible; con ejercicio, tarjeta con categoría en color, nombre, «Se mide en …» y botón «Cambiar».
- `ExerciseResultFields.tsx`: campos grandes con − / +, unidades y tiempo en minutos y segundos.
- `register-exercise-result.css`, `exercise-result-form.css`, `exercise-selector.css`, `exercise-result-fields.css`: estilos nuevos (prefijos `mark-*`, `exercise-*`) y eliminación de las reglas sin uso.

## Fuera de alcance

- `RegisterExerciseResultPage.tsx`, `RegisterExerciseResultView.Types.ts`, validación por tipo, `createExerciseResult`, mensaje de éxito, redirección y preselección por `?exerciseId=`.
- Archivos nuevos (salvo este SDD) y tests nuevos: hoy no hay tests de esta vista.
- `resources.css`: contiene reglas `.register-result-*` que esta vista ya no usa (la comparte con `register-wod-result-*`, que sigue usándolas parcialmente). No se tocan por estar fuera de la lista de archivos de la Issue; queda como limpieza futura.

## Comportamiento

- **Sin ejercicio:** buscador + lista visible («Sugeridos»: los 8 primeros del catálogo; al escribir, todas las coincidencias con «N resultados»), ↑ ↓ Enter Escape; filas atenuadas «2 Resultado» y «3 Cuándo» (`aria-hidden`) con «Elige un ejercicio para continuar». No se muestra el botón de guardar.
- **Con ejercicio:** tarjeta con «Cambiar», que llama a `onExerciseChange("")` (valor ya soportado por la página) y devuelve el foco al buscador.
- **Textos de medición:** WEIGHT «peso y reps», REPS «repeticiones», TIME «tiempo», DISTANCE «distancia», WEIGHT_DISTANCE «peso y distancia», DISTANCE_TIME «distancia y tiempo»; otro valor, tal cual.
- **Campos:** pasos de − / +: peso 2,5 kg, reps 1, distancia 100 m, minutos 1, segundos 5; nunca baja de 0; se puede escribir (`inputmode` decimal/numérico, sin flechas nativas). Mismas llamadas `onRepsChange`, `onWeightChange`, `onDistanceChange`. `id`: `weightKg`, `reps`, `distanceM`, `durationSeconds` (segundos) y `durationMinutes` (minutos, nuevo), `performedAt`.
- **Tiempo:** `onDurationChange(min × 60 + s)`; al cargar, `durationSeconds` se reparte en minutos y segundos; los segundos tecleados se limitan a 59 y el + / − de segundos arrastra los minutos (0:58 + 5 s → 1:03).
- **Fecha:** al montar, si `performedAt` está vacío se marca «Hoy» y se llama una vez a `onPerformedAtChange("YYYY-MM-DDTHH:mm")` (hora local). «Ayer» envía la misma hora del día anterior; «Otra fecha» muestra `input#performedAt` (`datetime-local`, 16 px). Línea de ayuda: «Hoy, a las 08:20».
- **Resumen:** «100 kg × 5 reps», «1 rep», «2000 m · 7:45»… (reutiliza `formatReps` y `formatWodResultTime`); «Completa el resultado» mientras falten datos.

## Accesibilidad

`section` + `aria-labelledby` por paso; − / + con `aria-label` («Sumar 2,5 kg», «Restar 1 rep»); píldoras con `aria-pressed` en `role="group"`; zonas táctiles ≥ 44 px; foco turquesa; 16 px en campos; `prefers-reduced-motion` respetado.

## Criterios de aceptación

- [x] No se ha creado ningún archivo de código; solo se modifican los de la tabla (más `specs/` y `.workflow/`).
- [x] Sin cambios en `RegisterExerciseResultPage.tsx`, tipos, API ni validación.
- [x] Tres pasos con tarjeta del ejercicio y «Cambiar»; sin «Tipo de medición: WEIGHT».
- [x] Campos grandes con − / +, unidades y tiempo en minutos y segundos.
- [x] La fecha queda en «Hoy» por defecto y se cambia con un toque.
- [x] Resumen «Vas a guardar» antes del botón.
- [ ] Bien a 360, 390 y 430 px, tablet y escritorio; sin zoom en iOS (manual).
- [x] `npm run lint`, `npm run test` y `npm run build` pasan (test con los 2 fallos preexistentes de Legal/Privacy).

## Verificación manual (a realizar por el usuario)

- Sin ejercicio: lista sugerida, filtrado al escribir, selección con teclado, pasos 2 y 3 atenuados y sin botón de guardar.
- Con `?exerciseId=` el ejercicio llega preseleccionado (tarjeta); «Cambiar» vuelve al buscador con el foco.
- WEIGHT, REPS, TIME, DISTANCE, WEIGHT_DISTANCE y DISTANCE_TIME muestran sus campos; − / + respetan pasos y mínimo 0; 7:45 se guarda como 465 s.
- «Hoy», «Ayer» y «Otra fecha» guardan la fecha y hora esperadas.
- Validación igual que antes; éxito y redirección según la ampliación (ver más abajo).
- 360/390/430 px, tablet, escritorio e iPhone sin zoom.

Comprobación automática puntual: antes de entregar se ejecutó un test temporal en jsdom (eliminado después, sin dejar archivos) que cubrió el flujo completo: «Hoy» por defecto, filtrado y selección con teclado, 7:45 → 465, + de segundos, Hoy/Ayer/Otra fecha, «Cambiar» con foco, − / + y resumen.

## Ampliación: redirección al Diario y vocabulario «resultado»

### Cambios

- `RegisterExerciseResultPage.tsx`: tras guardar con éxito, redirige a `/history` (Progreso → Diario) en lugar de `/my-exercise-results`. Se mantienen el temporizador de 3 s, `replace: true`, la limpieza del formulario y la cancelación del temporizador anterior. Solo cambian, además, dos textos:
  - éxito: «✓ Resultado guardado. Te llevamos al diario…» (mismo estado `success`, `role="status"`);
  - error de envío: «No se pudo guardar el resultado».
  - Los mensajes de validación no contenían «marca»; no cambian.
- `RegisterExerciseResultView.tsx`: antetítulo «Nuevo resultado» y `<h1>` «¿Qué has hecho <span>hoy?</span>» (acento naranja). El enlace «‹ Récords» se mantiene.
- `ExerciseResultForm.tsx`: botón «Guardar resultado» / «Guardando…».
- Ningún texto visible de la pantalla dice «marca» ni «PR».

### Fuera de alcance

Validación, petición, estados, preselección por `?exerciseId=`, nombres de clases CSS (`mark-*`) y de archivos/rutas (`/exercise-results/new`).

### Tests

Ningún test existente buscaba «Registrar marca», «marca registrada» ni `/my-exercise-results` tras el envío (no hay tests de `RegisterExerciseResultPage` ni de esta vista), así que no hay tests que actualizar.

### Verificación manual añadida

- Tras guardar aparece «✓ Resultado guardado. Te llevamos al diario…» y, a los 3 s, se llega a `/history` con el resultado nuevo en «Hoy», con insignia PR solo si es récord.
- Un error de envío muestra «No se pudo guardar el resultado».
- Ningún texto de la pantalla dice «marca».
