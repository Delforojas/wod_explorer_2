# Issue #258: Mostrar contador de caracteres en la búsqueda de ejercicios

## Objetivo

Mostrar el número de caracteres escritos en el campo de búsqueda del catálogo
público de ejercicios.

## Alcance

- Añadir un contador discreto junto al campo de búsqueda de
  `frontend/src/components/ExerciseFilter/ExercisesList.tsx`.
- Derivar el contador del valor visible actual de `search`, incluidos los
  espacios, sin modificarlo ni almacenarlo como estado adicional.
- Actualizar el valor al escribir, borrar, limpiar con el control existente o
  pulsar Escape.
- Mostrar `0 caracteres` cuando el campo de búsqueda esté vacío.
- Mantener los estilos responsivos existentes del catálogo y ampliar las
  pruebas de interacción del listado.

## Fuera de alcance

- Backend, API, base de datos, autenticación y dependencias.
- Reglas de búsqueda, filtros, ordenación y número de resultados del catálogo.
- Límites de longitud, cambios de navegación o rediseños del catálogo.

## Comportamiento esperado

- Con el campo vacío, se muestra `0 caracteres`.
- Al escribir `Sentadilla`, se muestra `10 caracteres`.
- El contador representa la longitud del valor actual del input, también al
  borrar caracteres o limpiarlo.
- El filtrado, la ordenación y el contador de resultados actual conservan su
  comportamiento.
- El contador permanece visible y legible junto al control en móvil y
  escritorio, sin ocultar el buscador.

## Criterios de aceptación

1. El contador aparece en el catálogo de ejercicios.
2. Refleja la longitud del valor actual del campo al escribir, borrar o limpiar
   la búsqueda.
3. Muestra `0 caracteres` con el campo vacío.
4. No modifica la lógica de búsqueda, los filtros ni el número de resultados.
5. Funciona en escritorio y móvil sin ocultar el control de búsqueda.
6. Las pruebas frontend relevantes se actualizan o amplían y pasan los checks
   aplicables.

## Restricciones

- Implementar únicamente con React, TypeScript, CSS y Vitest ya presentes.
- Mantener el estado de búsqueda local y derivar el contador de `search.length`.
- Reutilizar el contenedor y las variables de estilo del catálogo, sin nuevas
  dependencias ni componentes compartidos no justificados.
