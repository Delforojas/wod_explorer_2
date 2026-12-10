# Spec 282 — Pie de fecha corto y uniforme en Progreso y «1 rep» en singular

## Objetivo
Un único pie de fecha en Diario, Récords y Benchmarks: reloj + «Hoy · 23:44», «Ayer · 16:10», «3 nov · 16:10» o «3 nov 2025 · 16:10», en `--font-sans` con `tabular-nums`. Textos de repeticiones correctos: «1 rep» / «N reps».

## Alcance
Solo los archivos de la Issue. Sin backend, APIs, hooks ni rutas. No se modifican `formatWodResultDate` ni la regla global `time` de `base.css` (las usan Inicio y `WodResultCard`).

## Comportamiento
- `resultPresentation.ts`: `formatShortResultDate(date, now = new Date())` (día local, `Intl.DateTimeFormat("es-ES")`, sin punto tras el mes, año solo si no es el actual) y `formatReps(count)`; AMRAP y «Progreso» usan `formatReps`.
- `historyPresentation.ts`: `getExerciseResultLines` usa `formatReps`.
- Marcado común: `<time className="progress-date" dateTime={performedAt} title={fechaLarga}>` con icono de reloj (`NavigationIcon`) en las tarjetas del Diario (pie con papelera), de Récords (`ExerciseResultCard`) y de Benchmarks. `fechaLarga` sale de `formatWodResultDate` / `formatExerciseResultDate` (sin modificar). Los encabezados de día del Diario se mantienen.
- CSS: `.progress-date` en `my-exercise-results.css` (icono 14 px, gris `#a1a1aa`, 13 px, `--font-sans`, `tabular-nums`); la clase sustituye a la monoespaciada global de `time` solo en estas tarjetas.

## Criterios de aceptación
Los de la Issue #282. Automáticos: lint/test/build. Manual: el pie se ve igual en las tres pestañas, sin monoespaciada en Benchmarks.
