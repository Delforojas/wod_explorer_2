# Tareas: Issue #258

1. [x] Añadir al listado de ejercicios un contador derivado de `search.length`
   que muestre cero con el campo vacío y se actualice con el valor visible.
   - Dependencias: ninguna.
   - Comprobación: el contador no cambia las entradas de `filterExercises`, la
     ordenación ni el conjunto de ejercicios visibles.

2. [x] Aplicar un estilo discreto y responsivo al contador dentro del patrón
   visual del buscador de ejercicios.
   - Dependencias: tarea 1.
   - Comprobación: el control de búsqueda conserva visibilidad y el contador
     usa las variables y flujo existentes en móvil y escritorio.

3. [x] Ampliar las pruebas de interacción del listado para cubrir el estado
   vacío, escritura, borrado y limpieza de la búsqueda.
   - Dependencias: tarea 1.
   - Comprobación: las pruebas observan el texto correcto y preservan el
     comportamiento de filtrado ya probado.

4. [x] Ejecutar lint, pruebas y build aplicables del frontend.
   - Dependencias: tareas 2 y 3.
   - Comprobación: `npm run lint`, `npm run test` y `npm run build` finalizan
     correctamente.
