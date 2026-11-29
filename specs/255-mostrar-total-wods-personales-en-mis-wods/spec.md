# Issue #255: Mostrar total de WODs personales en Mis WODs

## Objetivo

Mostrar el total de WODs personales cargados en el encabezado de la página Mis WODs para que cada usuario conozca el tamaño de su colección.

## Alcance

- Presentar un contador discreto derivado de la lista de WODs que ya recibe la página.
- Mostrar el contador solo después de una carga satisfactoria, incluido el valor `0` para una lista vacía.
- Mantener los estados existentes de carga y error sin un total visible.
- Actualizar el contador cuando cambie la lista mantenida por la interfaz.
- Cubrir el comportamiento con pruebas de presentación y de página.

## Fuera De Alcance

- Nuevas peticiones, endpoints, cambios de backend, filtros, paginación, estadísticas globales o rediseños.

## Comportamiento Esperado

- Una lista de tres WODs muestra el total `3` en el encabezado de Mis WODs.
- Una lista vacía cargada correctamente muestra `0`.
- Mientras la carga inicial está pendiente o se produce un error, no se renderiza el contador.
- Al eliminar un WOD y actualizarse la lista local, el contador refleja el nuevo total sin recargar la página.

## Criterios De Aceptación

- [ ] Con tres WODs personales, se muestra el total `3`.
- [ ] Con una lista vacía cargada correctamente, se muestra `0`.
- [ ] Durante carga o error no se presenta un número como si los datos estuvieran completos.
- [ ] El total se actualiza al cambiar la lista, sin recargar la página cuando la UI ya actualiza sus datos.
- [ ] Las pruebas pertinentes del componente o página se actualizan o añaden y pasan.
- [ ] No se modifican endpoints, base de datos, scripts de workflow, agentes ni configuración de OpenCode.

## Restricciones

- Reutilizar la lista `wods` existente; no duplicar estado ni iniciar solicitudes adicionales.
- Mantener la arquitectura page/container y view/presentación.
- Conservar los patrones de CSS, accesibilidad y responsive existentes.
