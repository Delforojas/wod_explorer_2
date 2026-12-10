# Spec 274 — Rediseño de Ejercicios y eliminación de «Ordenar por»

## Objetivo
Adaptar `/exercises` (`ExercisesView` → `ExercisesList`) al estilo de la app y de Explorar WODs (#273): cabecera editorial, buscador grande, tarjetas en cuadrícula y etiquetas en español. Se elimina «Ordenar por».

## Alcance (solo archivos existentes)
`ExercisesList.tsx`, `exercise.css`, `ExercisesList.test.tsx`. Sin cambios en `exerciseFilters.ts` (`sortExercises` sigue existiendo y probado), `ExercisesView.tsx`, API, rutas, ni estilos compartidos (`my-wod-row`, `my-wods-*`, `catalog-search-*`, reglas `exercise-*` de `resources.css`).

## Comportamiento
- Cabecera: «CATÁLOGO DE EJERCICIOS» (turquesa), «Aprende cada **movimiento.**», subtítulo.
- Buscador: etiqueta solo para lectores de pantalla (`htmlFor` intacto), 52 px, 16 px de texto, placeholder «Back squat, pull-up, remo…», limpiar, `Escape`. El contador de caracteres solo aparece con texto.
- Contador de resultados: `role="status"` + `aria-live="polite"`, oculto visualmente, mismos textos.
- Se elimina `.exercise-sort`, el estado `sort`, `sortExercises` y su import; la lista usa `filteredExercises` en el orden de la API.
- Tarjeta: nombre, categoría con punto de color (Halterofilia/Gimnásticos/Cardio/Strongman/Otros), medida en píldora (Peso/Repeticiones/Tiempo/Distancia/Peso y distancia/Distancia y tiempo; un valor desconocido se muestra tal cual) y, con sesión, «+ Registrar» con el mismo `Link`, `aria-label` y clases `catalog-register-*`.
- Cuadrícula: 1 columna (móvil), 2 (≥600 px), `auto-fill minmax(240px, 1fr)` (≥900 px). Hover −3 px; `prefers-reduced-motion` respetado.
- Estado vacío: mismos textos, tarjeta con borde discontinuo.

## Criterios de aceptación
Los de la Issue #274. Automáticos: lint/test/build. Manuales: 360/390/430 px, tablet y escritorio.
