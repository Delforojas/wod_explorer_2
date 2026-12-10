# Spec 277 — Benchmarks como panel de progreso

## Objetivo
Rediseñar `/exercise-results` (`MyExerciseResultsView`) como el panel de progreso del atleta: cabecera editorial con CTA principal, resumen numérico, controles compactos, tarjetas que destacan el resultado y los récords, y un estado vacío que lleve a la primera marca.

## Alcance (solo archivos existentes)
`MyExerciseResultsView.tsx`, `my-exercise-results.css`, `myExerciseResultsPresentation.test.tsx`. Sin cambios en hooks, `exerciseResultsFilter.ts`, `exerciseResultsMode.ts`, tipos, página contenedora, API, rutas, `ExerciseResultCard.tsx`, `ExerciseResultsList.tsx` ni `PersonalBestBadge.tsx`. `.exercise-results-page` es compartida con Historial: se añade la clase `benchmarks-page` y todo estilo nuevo va bajo ella.

## Comportamiento
- Cabecera: «SEGUIMIENTO PERSONAL» (turquesa), `<h1>Benchmarks</h1>`, subtítulo nuevo; «+ Add Score» como botón principal naranja (48 px). `nav` con `aria-label="Secciones de Benchmarks"`.
- Resumen (`dl`): «Marcas registradas» (`results.length`), «Récords personales» (`personalBests.length`, trofeo ámbar) y «Ejercicios trabajados» (`exerciseId` distintos). Solo sin carga ni error y con `results.length > 0`.
- Barra de herramientas: modo (control en píldora; «Personal Records» con trofeo) y buscador (etiqueta «Buscar ejercicio» solo para lectores de pantalla, 48 px, 16 px). En ≥900 px comparten fila (buscador `flex:1`, `max-width:420px`).
- Tarjetas (solo CSS): cuadrícula 1/2/`auto-fill minmax(260px,1fr)`; valor protagonista (display 28–30 px); pie con fecha y papelera; récord personal con borde ámbar (`:has()`) y «PR» como píldora ámbar.
- Estados: vacío «All Scores» guiado (icono, título con `role="status"`, texto, CTA «+ Registrar mi primera marca» → `/exercise-results/new`, enlace «Ver ejercicios →» → `/exercises`); vacío «Personal Records» con ayuda y sin CTA; búsqueda sin resultados como tarjeta compacta; carga y error como tarjeta, reintento como botón de contorno.

## Criterios de aceptación
Los de la Issue #277. Automáticos: lint/test/build. Manuales: 360/390/430 px, tablet y 1280–1920 px; Historial sin cambios visuales.
