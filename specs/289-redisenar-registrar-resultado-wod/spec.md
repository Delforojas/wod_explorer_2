# Spec 289 - Rediseñar Registrar resultado de WOD con el estilo de #288

## Objetivo

Registrar el resultado de un WOD (`/my-wod-results/new`) igual que registrar un ejercicio (#288): tres pasos numerados (WOD → Resultado → Cuándo), tarjeta del WOD elegido con «Cambiar», cifras grandes con − / +, tiempos en min:seg, fecha con «Hoy/Ayer/Otra fecha», resumen «Vas a guardar» y vuelta al Diario.

## Alcance

- `RegisterWodResultView.tsx`: enlace «‹ Progreso» (a `/history`), antetítulo «Nuevo resultado», `<h1>` «¿Qué WOD has hecho *hoy?*», sin `MyWodsNavigation` ni botón «Resultados»; estados de carga, vacío y error con el estilo nuevo (vacío: «Empieza creando tu primer WOD», CTA «+ Crear WOD» a `/create-wod` y enlace «Explorar WODs» a `/wods`).
- `WodResultForm.tsx`: tres pasos (`section` + `aria-labelledby`), selector de WOD (combobox con lista visible), paso «Cuándo» con píldoras, resumen «Vas a guardar», botón «Guardar resultado»/«Guardando…» y «Cancelar» a `/history`. Pasos 2 y 3 atenuados (`aria-hidden`) sin WOD y sin botón de guardar.
- `WodResultSelected.tsx`: tarjeta del WOD elegido (modalidad legible, nombre, time cap, hasta 3 ejercicios + «+N») con «Cambiar» (`onChange("wodVersionId", "")` y foco al buscador). Exporta también `WodModalityBadge` y `WodTimeCap`, usados por la lista.
- `ForTimeResultFields.tsx`: interruptor «Terminado / No terminado», tiempo en minutos y segundos, y progreso con − / + y píldoras para el ejercicio alcanzado. Exporta `WodStepperField` (campo con − / +), que reutiliza `AmrapResultFields.tsx`.
- `AmrapResultFields.tsx`: «Rondas» y «Reps extra» con − / +. `EmomResultFields.tsx`: interruptor «Completado / No completado».
- Seis CSS de la vista reescritos con el prefijo `wr-*` y los mismos valores que #288; se eliminan las reglas sin uso.
- `RegisterWodResultPage.tsx`: **solo** la redirección tras guardar, ahora `/history` (mismo `replace: true`).

## Fuera de alcance

- Lógica de `RegisterWodResultPage.tsx` (carga, `?wodId=`, validación, `createWodResult`, errores) y `RegisterWodResultView.Types.ts`.
- CSS compartido (`forms.css`, `resources.css`, `preferences.css`, `wod-*` de otras pantallas). Las reglas de esas hojas para las clases antiguas (`wod-register-form-*`, `register-wod-result-*`, etc.) quedan sin uso; limpieza futura.
- `MyWodsNavigation.tsx`: tras esta Issue ya no lo usa ninguna vista; no se borra (fuera de la tabla de archivos).
- Tests nuevos: no existen tests de esta vista y la Issue no permite crear archivos.

## Comportamiento

- **Sin WOD:** buscador y lista a la vista («Sugeridos»: 4 de cada grupo; al escribir, «N resultados»), agrupada en «Del catálogo» (`GENERIC`) y «Tus WODs». Cada fila muestra el nombre, la modalidad (For Time naranja, AMRAP turquesa, EMOM azul) y el time cap en minutos («20′»). «v2» solo si el WOD tiene varias versiones. Teclado ↑ ↓ Enter Escape y `aria-*` del combobox; el input mantiene `id="result-wod"`. Elegir llama a `onChange("wodVersionId", String(version.id))`.
- **For Time terminado:** minutos y segundos; `onChange("timeSeconds", String(min × 60 + s))` (4:32 → `"272"`). **No terminado:** «Rondas completadas», «Ejercicio alcanzado» (píldoras numeradas, una sola elegida, `onChange("progressItemId", id)`), y «Cantidad hecha en ese ejercicio» (Reps, Metros y Tiempo en min:seg → `progressDurationSeconds`), con la ayuda «Introduce al menos una cantidad…».
- **AMRAP:** Rondas y Reps extra. **EMOM:** Completado / No completado (`onChange("completed", …)`).
- **Pasos de − / +:** rondas 1, reps 1, metros 10, minutos 1, segundos 5; nunca baja de 0; segundos tecleados limitados a 59; el + de segundos arrastra los minutos.
- **ids conservados:** `result-wod`, `result-date`, `for-time-completed` (grupo), `for-time-seconds`, `progress-rounds`, `progress-item` (grupo), `progress-reps`, `progress-distance`, `progress-duration`, `amrap-rounds`, `amrap-extra-reps`, `emom-completed` (grupo). Nuevos: `for-time-minutes` y `progress-duration-minutes`. Se mantienen `required` y `disabled={saving}`.
- **Fecha:** «Hoy», «Ayer» y «Otra fecha» (`input#result-date`, `datetime-local`, 16 px) con `onChange("performedAt", "YYYY-MM-DDTHH:mm")` en hora local. Al entrar, si el valor está vacío o es de hoy, se llama una vez a `onChange("performedAt", <ahora>)`: `performedAt` inicial se calcula al cargar la aplicación y, como el campo queda oculto bajo «Hoy», sin este refresco podría guardarse una hora antigua.
- **Resumen:** «Fran · 4:32», «3 rondas + 12 reps (Thrusters)», «Cindy · 18 rondas + 5 reps», «Completado»/«No completado»; «Completa el resultado» mientras falten datos.
- **Tras guardar:** `/history` (Progreso → Diario) con `replace: true`.

## Accesibilidad

`section` + `aria-labelledby` por paso; interruptores y píldoras con `aria-pressed` dentro de `role="group"`; − / + con `aria-label` («Sumar 1 ronda», «Restar 5 s»); zonas táctiles ≥ 44 px; foco turquesa; 16 px en los campos de texto; `prefers-reduced-motion` respetado.

## Criterios de aceptación

- [x] No se ha creado ningún archivo de código; solo se modifican los de la tabla (más `specs/` y `.workflow/`).
- [x] Sin cambios de lógica salvo la redirección a `/history`.
- [x] Mismo lenguaje visual que #288: 3 pasos, tarjeta con «Cambiar», − / +, min:seg, «Hoy/Ayer», «Vas a guardar».
- [x] Ya no aparecen `FOR_TIME`, «versión 1» ni segundos crudos, ni `<select>` nativos para el WOD, el estado o el ejercicio alcanzado.
- [x] Sin el botón «Resultados» en la cabecera.
- [ ] Bien a 360, 390 y 430 px, tablet y escritorio; sin zoom en iOS (manual).
- [x] `npm run lint`, `npm run test` y `npm run build` pasan (test con los 2 fallos preexistentes de Legal/Privacy).

## Verificación manual (a realizar por el usuario)

- Sin WOD: lista, búsqueda, teclado, pasos atenuados y sin botón de guardar. Con `?wodId=` el WOD llega preseleccionado (tarjeta).
- For Time terminado: 4:32 se guarda como `timeSeconds = 272`. No terminado: rondas, ejercicio alcanzado y al menos una cantidad; los errores de validación actuales siguen funcionando.
- AMRAP: rondas y reps extra. EMOM: completado o no completado.
- «Hoy», «Ayer» y «Otra fecha» guardan bien `performedAt`.
- Tras guardar se llega a `/history` con el resultado en «Hoy» (con «PR» si es su mejor marca, según #283).
- Estado vacío (sin WODs): texto, «+ Crear WOD» y «Explorar WODs».
- 360/390/430 px, tablet, escritorio e iPhone sin zoom.

Comprobación automática puntual: antes de entregar se ejecutó un test temporal en jsdom (eliminado después, sin dejar archivos) que cubrió: agrupación y time cap en la lista, filtrado y selección con teclado, 4:32 → `"272"`, For Time no terminado, AMRAP, EMOM, Hoy/Ayer/Otra fecha, «Cambiar» con foco y los resúmenes.
