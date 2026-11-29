# Tasks

- [x] 1. Reubicar el contador derivado de WODs personales en el encabezado de `MyWodsList` y conservar su espaciado móvil.
  - Dependencias: ninguna.
  - Comprobación: el contador usa exclusivamente `wods.length` y no cambia las solicitudes existentes.

- [x] 2. Actualizar las pruebas de presentación y página para cubrir tres WODs, lista vacía, carga, error y actualización tras eliminación.
  - Dependencias: task 1.
  - Comprobación: las pruebas enfocadas pasan.

- [x] 3. Ejecutar lint, todas las pruebas y build del frontend.
  - Dependencias: tasks 1 y 2.
  - Comprobación: todos los comandos terminan con código de salida 0.
