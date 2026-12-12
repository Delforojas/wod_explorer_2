# Plan 299

## Enfoque técnico

1. **Migración** `005_wod_version_notes.sql`: mismo patrón que la 004 (consulta a `information_schema.columns`, `PREPARE` condicional con `ALTER TABLE wod_versions ADD COLUMN notes VARCHAR(1000) NULL AFTER rounds, ALGORITHM=INSTANT`). `TestDatabaseConfiguration` carga todos los `.sql` de `Docker/mysql/init/`, así que Testcontainers ya tendrá la columna.
2. **Entidad** `WodVersion`: `@Column(length = 1000) private String notes;`, `getNotes()`, constructor de 6 argumentos; el de 5 delega con `notes = null`.
3. **DTOs**: `WodDefinitionRequest` añade `@Size(max = 1000) String notes` (tras `rounds`); `WodVersionResponse` añade `String notes` tras `rounds`.
4. **Servicio** `WodAggregateService`: helper privado `normalizeNotes(String)` (trim; `null` si queda vacío); `createVersion` pasa `normalizeNotes(request.notes())`; las dos construcciones de `WodVersionResponse` añaden `version.getNotes()`.
5. **Mapper** `WodVersionMapper.toResponse`: añade `wodVersion.getNotes()`; `toEntity` no cambia.
6. **Tests**: actualizar las construcciones de `WodDefinitionRequest` y añadir casos (guardado/devuelto, normalización, `n+1` conservando la anterior); en `WodPrescriptionApiIntegrationTest`, `POST /wods` autenticado con JWT (patrón de `ProviderOnlySecurityTests`) con `notes` y `GET`, y `400` con >1000 caracteres; en `WodPrescriptionMigrationIntegrationTest`, reaplicar la 005.

## Componentes afectados

`Docker/mysql/init/`, `entity/`, `dto/`, `service/`, `mapper/` y tests del backend. Sin cambios en API existente más allá del campo opcional nuevo (compatible hacia atrás).

## Verificación

- `cd backend && ./mvnw test` (requiere Docker para Testcontainers).
- `git diff --check`.
- La migración se verifica solo en Testcontainers; no se ejecuta en la base real (producción se aplica a mano, fuera de este Issue).
