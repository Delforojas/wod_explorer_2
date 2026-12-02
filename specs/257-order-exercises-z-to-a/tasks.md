# Tasks: Issue #257

1. [x] Implementar la ordenación pura `Nombre (Z-A)` sobre ejercicios filtrados sin mutar el array de entrada.
   - Dependencias: ninguna.
   - Comprobación: prueba unitaria de orden descendente, comparación sin distinción de mayúsculas y no mutación.

2. [x] Incorporar al listado del catálogo el selector de ordenación y derivar los ejercicios mostrados después de la búsqueda.
   - Dependencias: tarea 1.
   - Comprobación: pruebas de interacción para el orden inicial, Z-A, combinación con búsqueda y restauración de `Orden habitual`.

3. [x] Aplicar estilos responsivos y accesibles al selector reutilizando el lenguaje visual actual.
   - Dependencias: tarea 2.
   - Comprobación: revisión de etiqueta asociada, foco visible y disposición móvil.

4. [x] Ejecutar las verificaciones de frontend aplicables y revisar la trazabilidad final.
   - Dependencias: tareas 1, 2 y 3.
   - Comprobación: `npm run lint`, `npm run test` y `npm run build` finalizan correctamente.
