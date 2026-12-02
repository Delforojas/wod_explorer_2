# Issue #256: Ordenar Mis WODs por nombre A-Z

## Objetivo

Permitir que la persona usuaria ordene alfabéticamente sus WODs personales en la vista Mis WODs mediante la opción Nombre (A-Z).

## Alcance

- Añadir una opción de ordenación Nombre (A-Z) a la lista de Mis WODs.
- Mantener la ordenación actual como opción predeterminada y permitir restaurarla sin recargar la página.
- Ordenar en el frontend los WODs ya cargados, de forma ascendente y sin distinguir mayúsculas de minúsculas.
- Mantener intactos el array de datos original, la selección de WODs, la navegación y los estados de carga, error y lista vacía.
- Añadir pruebas de la interacción de ordenación.

## Fuera de alcance

- Persistir preferencias de ordenación.
- Cambiar backend, base de datos, contratos de API, dependencias o configuración.
- Modificar el catálogo público, filtros existentes, definición de WOD o el diseño global.

## Comportamiento esperado

1. Al cargar Mis WODs, la lista conserva el orden recibido actualmente.
2. La persona usuaria puede seleccionar Nombre (A-Z) mediante un control nativo etiquetado.
3. La lista se muestra por nombre ascendente, sin distinción entre mayúsculas y minúsculas, a partir de una copia del array cargado.
4. Al volver a la opción de orden habitual, se recupera exactamente el orden recibido sin nuevas peticiones.
5. Los WODs siguen abriendo, editándose y eliminándose con los mismos identificadores; los estados de carga, error y vacío no cambian.

## Criterios de aceptación

- [ ] La vista mantiene su orden habitual al cargar.
- [ ] El usuario puede elegir Nombre (A-Z) y obtiene una lista alfabética.
- [ ] Puede volver a la ordenación habitual sin recargar la página.
- [ ] La lista vacía y los estados de carga/error mantienen su comportamiento.
- [ ] Se añaden o actualizan pruebas de la ordenación y pasan las verificaciones aplicables.
- [ ] No se modifican backend, base de datos, dependencias ni configuración.

## Restricciones

- Usar React, TypeScript, CSS y Vitest existentes.
- Mantener el idioma de interfaz en español, controles semánticos y etiquetas accesibles.
- No añadir peticiones HTTP ni mutar los datos devueltos por `useMyWods`.
