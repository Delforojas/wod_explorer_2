# Plan técnico: Issue #258

## Enfoque técnico

`ExercisesList` ya controla el valor crudo de búsqueda mediante `search`. Se
renderizará un texto de contador dentro del contenedor `.exercise-search`,
inmediatamente después de `.catalog-search-control`, derivado de
`search.length`. Esto conserva el valor y las reglas de filtrado existentes:
`filterExercises` seguirá recibiendo el mismo `search` sin cambios.

El texto usará `carácter` para el valor 1 y `caracteres` para los demás valores,
incluido cero. No necesita estado, efectos ni memoización porque se deriva en
tiempo constante del estado ya necesario para el input controlado.

Se añadirá una regla CSS específica y mínima en `resources.css`, alineada con
el tamaño, espaciado y color discreto del contador de caracteres del catálogo
de WODs. Al estar dentro del contenedor flex en columna, conservará la
disposición móvil y de escritorio existente sin ocultar el buscador.

## Componentes afectados

- `frontend/src/components/ExerciseFilter/ExercisesList.tsx`: texto derivado
  del contador junto al buscador existente.
- `frontend/src/styles/resources.css`: estilo discreto del contador de
  caracteres de ejercicios.
- `frontend/src/components/ExerciseFilter/ExercisesList.test.tsx`: pruebas de
  valor inicial, escritura, borrado y limpieza.

## Estrategia de implementación

1. Añadir el contador derivado de `search.length` al listado de ejercicios, sin
   modificar `exerciseFilters.ts`, el estado de ordenación ni el listado
   visible.
2. Aplicar el estilo CSS local y responsivo que reutiliza los tokens y el
   espaciado del buscador existente.
3. Ampliar las pruebas interactivas para demostrar el conteo inicial, las
   actualizaciones al cambiar el input y la limpieza mediante los mecanismos
   ya disponibles.
4. Ejecutar lint, tests y build del frontend.

## Verificación

- La prueba de interacción demuestra `0 caracteres` inicial, el número exacto
  al escribir y al borrar, y el reinicio a cero al limpiar con Escape y el
  botón existente.
- Las pruebas existentes de búsqueda y ordenación demuestran que los resultados
  visibles conservan su comportamiento.
- `npm run lint`, `npm run test` y `npm run build`, ejecutados desde
  `frontend/`, deben finalizar con código 0.
- La revisión de CSS confirma que el contador usa el flujo responsivo existente
  y no elimina ni oculta el control de búsqueda.
