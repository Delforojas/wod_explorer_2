# Spec: Optimizar GET /api/wods y eliminar consultas N+1

## Objetivo

Reducir sustancialmente las consultas SQL ejecutadas por `GET /api/wods` sin cambiar el contrato de `WodAggregateResponse`, la visibilidad de los WODs ni la preservación de sus versiones históricas.

## Alcance

- Cargar en bloque la última versión de los WODs visibles.
- Cargar en bloque los ítems de las versiones seleccionadas, sus prescripciones, reglas de progresión y extensiones de tiempo.
- Evitar consultas a repositorios dentro del bucle de conversión de cada WOD.
- Proteger con pruebas de regresión las respuestas con composiciones, prescripciones, reglas, extensiones y múltiples versiones.
- Documentar la línea base disponible y el procedimiento reproducible para comparar consultas JDBC y tiempos localmente y tras el despliegue.
- Retirar instrumentación temporal de diagnóstico si estuviera presente.

## Fuera de alcance

- Cambios al contrato HTTP, al frontend, a la caché o a la infraestructura de Render/Enzonic.
- Cambios de esquema, migraciones o alteración de versiones y resultados históricos.
- Prometer una latencia de producción no medida.

## Comportamiento esperado

`GET /api/wods` mantiene HTTP 200 y devuelve el mismo contenido de agregados: datos del WOD y propietario cuando corresponde, versión vigente, tipo, límites, rondas, ítems ordenados, prescripciones, reglas de progresión y extensiones de tiempo. La selección de WODs visibles conserva las reglas actuales para visitantes y usuarios autenticados, incluido el estado archivado.

Para todos los WODs visibles se debe resolver la última versión por `versionNumber`, cargar los datos relacionados con consultas agrupadas y asociarlos en memoria por identificador. Los WODs sin reglas, extensiones o prescripciones siguen devolviendo los campos o colecciones vacíos actuales.

## Criterios de aceptación

1. `GET /api/wods` devuelve HTTP 200 y conserva el contrato de `WodAggregateResponse`.
2. La visibilidad de WODs genéricos y personales, el archivado y el control de acceso no cambian.
3. Se selecciona la última versión correcta sin modificar versiones históricas ni resultados asociados.
4. Las consultas no crecen linealmente por WOD; para 23 WODs el objetivo orientativo es un máximo de 15 sentencias JDBC por petición, documentando cualquier desviación comprobada.
5. Existen pruebas de regresión para WODs con y sin reglas o extensiones, prescripciones, distinta cantidad de ítems y múltiples versiones.
6. Existe una comparativa reproducible con la línea base local disponible, las instrucciones para repetir la medición local y el TTFB de producción que debe registrarse después del despliegue.
7. Se ejecutan las verificaciones backend aplicables y no quedan logs de instrumentación ni estadísticas Hibernate de diagnóstico activas innecesariamente.

## Restricciones

- Respetar `DOMAIN.md`: la versión de un resultado es histórica e inmutable y el acceso privado se controla por propiedad.
- Mantener la arquitectura Controller -> Service -> Repository y DTOs explícitos.
- No añadir dependencias, caché, cambios de infraestructura ni cambios de esquema.
- Usar consultas JPA agrupadas y evitar `join fetch` de múltiples colecciones que multiplique filas.
