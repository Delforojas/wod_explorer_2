# Plan: Optimizar GET /api/wods y eliminar consultas N+1

## Enfoque técnico

1. Extender los repositorios existentes con consultas de lectura por colecciones de identificadores:
   - recuperar la versión con mayor `versionNumber` por cada WOD visible;
   - recuperar todos los `WodVersionItem` de esas versiones, ordenados por versión y posición, con el ejercicio necesario para el DTO;
   - reutilizar las consultas por lote existentes para prescripciones, reglas y extensiones.
2. En `WodAggregateService.findAll()`, cargar cada conjunto una vez, indexarlo por identificador y construir las respuestas sin ejecutar repositorios dentro de un bucle por WOD.
3. Conservar `findById`, creación, actualización y archivado con su flujo de lectura individual existente, ya que no son el problema de catálogo de la Issue.
4. Añadir pruebas unitarias de la carga agrupada que comprueben la selección de la última versión, el orden de los ítems y la asociación de datos opcionales, verificando una llamada por repositorio de lote y ninguna lectura individual por WOD.
5. Añadir una nota de medición reproducible con la línea base provista por la Issue. La medición de TTFB de producción se registra después del despliegue, sin estimarla durante el desarrollo local.

## Componentes afectados

- `WodAggregateService`: orquestación y ensamblado de respuestas del catálogo.
- `WodVersionRepository`: selección agrupada de versiones vigentes.
- `WodVersionItemRepository`: carga agrupada de ítems y ejercicios.
- `WodAggregateServiceTest`: cobertura de regresión del ensamblado en lote.
- `specs/261-optimizar-get-api-wods-y-eliminar-n-plus-uno/`: trazabilidad y medición.

## Decisiones

- Se realizan varias consultas pequeñas agrupadas en vez de una consulta con múltiples colecciones para evitar productos cartesianos y conservar el orden del contrato.
- La elección de la versión vigente se basa en `versionNumber`, como define la Issue, y no toca las entidades ni el esquema histórico.
- La medición de sentencias JDBC se valida con Hibernate Statistics solo en pruebas o desarrollo; no se deja habilitada en producción.

## Verificación

- Ejecutar la clase de pruebas de agregados y el conjunto backend completo.
- Ejecutar `./mvnw -q -DskipTests validate` y `./mvnw -q package`.
- Revisar que los cambios no introduzcan `System.out.println` ni configuración de estadísticas Hibernate.
- Registrar la línea base local de la Issue y el procedimiento de medición local y de TTFB posterior al despliegue.
