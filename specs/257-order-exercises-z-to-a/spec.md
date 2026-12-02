# Issue #257: Ordenar el catálogo de ejercicios de Z a A

## Objetivo

Permitir ordenar de forma alfabética descendente los ejercicios visibles del catálogo público, manteniendo la ordenación actual como comportamiento inicial.

## Alcance

- Añadir al catálogo de ejercicios el control de ordenación `Nombre (Z-A)` junto a la opción `Orden habitual`.
- Ordenar solo los ejercicios ya visibles después de aplicar la búsqueda actual.
- Mantener el cambio en frontend y usar los datos ya cargados, sin modificar contratos ni llamadas API.
- Actualizar pruebas unitarias y de interacción del catálogo afectadas por la ordenación.

## Fuera de alcance

- Backend, base de datos, endpoints y dependencias.
- Nuevos filtros, categorías o rediseños del catálogo.
- Cambios en la ordenación predeterminada entregada por la API.

## Comportamiento esperado

- Al abrir el catálogo, el listado conserva el orden recibido actualmente.
- Al seleccionar `Nombre (Z-A)`, se ordenan los resultados visibles por `name` de forma descendente, sin distinguir mayúsculas ni minúsculas.
- La búsqueda continúa filtrando antes de ordenar y no se altera al cambiar la opción de ordenación.
- Al volver a `Orden habitual`, se recupera el orden actual sin recargar la página.
- La operación de ordenación no muta el array de ejercicios recibido ni los estados existentes de carga, error o listado vacío.
- El control usa una etiqueta asociada, un elemento `select` nativo y los estilos responsivos existentes del catálogo.

## Criterios de aceptación

- [ ] Al abrir el catálogo se mantiene la ordenación actual.
- [ ] Al seleccionar `Nombre (Z-A)` los ejercicios visibles se ordenan de Z a A.
- [ ] Búsqueda y filtros existentes siguen funcionando junto a la ordenación.
- [ ] Se puede recuperar la ordenación habitual sin recargar.
- [ ] Los estados vacío, carga y error mantienen su comportamiento.
- [ ] Se añaden o actualizan pruebas y pasan las verificaciones aplicables.

## Restricciones

- Implementar únicamente en frontend con React, TypeScript, CSS y Vitest existentes.
- Mantener el estado de UI local al listado y derivar el conjunto visible sin duplicar datos.
- Reutilizar los patrones de control y foco visible ya presentes en el proyecto.
