# Plan: Issue #257

## Enfoque técnico

1. Extender el módulo puro `frontend/src/views/exercises/exerciseFilters.ts` con la ordenación descendente por nombre. La función recibirá el resultado filtrado y devolverá una copia ordenada solo para el modo `Nombre (Z-A)`; el modo habitual conservará la referencia y el orden recibidos.
2. Añadir al componente de presentación existente `frontend/src/components/ExerciseFilter/ExercisesList.tsx` un estado local para la opción de ordenación y un `select` nativo etiquetado. El listado se derivará primero con la búsqueda y después con la ordenación.
3. Añadir estilos locales en `frontend/src/styles/exercise.css` siguiendo el control de ordenación de Mis WODs, con diseño apilado en móvil y foco visible.
4. Ampliar las pruebas del módulo puro y del componente para cubrir orden Z-A, restauración del orden habitual, búsqueda combinada y no mutación del array de entrada.

## Componentes afectados

- `frontend/src/views/exercises/exerciseFilters.ts`: lógica pura de ordenación.
- `frontend/src/components/ExerciseFilter/ExercisesList.tsx`: estado local, control y conjunto visible.
- `frontend/src/styles/exercise.css`: estilos del control de ordenación.
- `frontend/src/views/exercises/exerciseFilters.test.ts`: comportamiento de ordenación pura.
- `frontend/src/components/ExerciseFilter/ExercisesList.test.tsx`: interacción observable del control.

## Estrategia de implementación

- Conservar `ExercisesPage` y `ExercisesView` sin cambios para preservar solicitudes y estados de carga/error.
- Mantener la búsqueda como fuente de los ejercicios visibles y aplicar la ordenación sobre su resultado.
- Usar `localeCompare` con configuración española y sensibilidad `base`, invertido para Z-A.
- No mutar los props ni el array filtrado: copiar antes de ejecutar `sort`.

## Verificación

- Ejecutar las pruebas específicas de filtros y listado del catálogo.
- Ejecutar `npm run lint`, `npm run test` y `npm run build` desde `frontend/`.
- Revisar que el control sea etiquetado, accesible por teclado, mantenga foco visible y se adapte a móvil.
- Revisar los cambios frente a la Issue y confirmar que carga, error y vacío no se modifican.
