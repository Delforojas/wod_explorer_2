# Spec 299 - Indicaciones opcionales (`notes`) en `wod_versions`

## Objetivo

Permitir guardar, por versión de WOD, un texto opcional con indicaciones de realización o escalado (p. ej. «Escala a 40/30 kg»).

## Alcance (solo base de datos y backend)

- Nuevo: `Docker/mysql/init/005_wod_version_notes.sql`.
- Backend: `WodVersion`, `WodDefinitionRequest`, `WodVersionResponse`, `WodAggregateService`, `WodVersionMapper`.
- Tests: `WodAggregateServiceTest`, `WodPrescriptionApiIntegrationTest`, `WodPrescriptionMigrationIntegrationTest` (migración idempotente).
- Fuera de alcance: frontend, `WodVersionRequest`, `WodVersionService`, `WodVersionController`, repositorios, `WodController`, `001_baseline.sql` y `DOMAIN.md`.

## Comportamiento esperado

- `wod_versions.notes VARCHAR(1000) NULL AFTER rounds`, sin `DEFAULT` ni `CHECK`, añadida con `ALGORITHM=INSTANT` y de forma idempotente.
- `POST` y `PUT /api/wods` aceptan `notes` opcional (máx. 1000 caracteres; más de 1000 devuelve `400`).
- El servicio recorta espacios; un texto `null`, vacío o solo con espacios se guarda como `NULL`.
- Las respuestas incluyen `version.notes` (tras `rounds`), `null` si no hay.
- Editar un WOD crea la versión `n+1` con sus notas; las versiones anteriores no cambian (el `update` ya crea siempre una versión nueva).
- WODs y resultados existentes siguen igual (`notes = null`).
- Se mantiene el constructor de 5 argumentos de `WodVersion`, que delega en el de 6 con `notes = null`; sin setters.

## Decisiones

- La columna va en `wod_versions` (no en `wods` ni `wod_version_items`) porque forma parte de la prescripción y los resultados apuntan a la versión exacta.
- Despliegue: primero la migración a mano en producción, después el backend (`ddl-auto=validate`).

## Criterios de aceptación

- [x] Solo se ha creado `Docker/mysql/init/005_wod_version_notes.sql`; el resto son modificaciones (más `specs/` y `.workflow/`).
- [x] La migración es idempotente: ejecutarla dos veces no falla.
- [x] `POST` y `PUT /wods` aceptan `notes` opcional (máx. 1000) y las respuestas lo incluyen en `version.notes`.
- [x] Una nota vacía o solo con espacios se guarda como `NULL`.
- [x] Editar un WOD crea una versión nueva con sus notas y las anteriores no cambian.
- [x] Los WODs y resultados existentes funcionan igual (`notes = null`).
- [x] `./mvnw test` pasa, incluidos los tests de integración con Testcontainers.
