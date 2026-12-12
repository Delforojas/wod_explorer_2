# Tasks 299

- [x] T1. Crear `Docker/mysql/init/005_wod_version_notes.sql` (idempotente, `ALGORITHM=INSTANT`). Depende de: ninguna.
- [x] T2. `WodVersion`: campo `notes`, `getNotes()`, constructor de 6 argumentos y el de 5 delegando. Depende de: T1.
- [x] T3. `WodDefinitionRequest` y `WodVersionResponse`: campo `notes`. Depende de: ninguna.
- [x] T4. `WodAggregateService` (`normalizeNotes`, `createVersion`, las dos respuestas) y `WodVersionMapper.toResponse`. Depende de: T2-T3.
- [x] T5. Tests unitarios en `WodAggregateServiceTest` (construcciones + 3 casos nuevos). Depende de: T4.
- [x] T6. Tests de integración: API (`POST`/`GET` con notes y `400` >1000) y reaplicación de la migración 005. Depende de: T1, T4.
- [x] T7. Verificación: `./mvnw test` y `git diff --check`. Depende de: T1-T6.
Verificación: ./mvnw test → 79 tests, 0 fallos, BUILD SUCCESS; git diff --check → 0.

Verificación: `./mvnw test` → 79 tests, 0 fallos, BUILD SUCCESS; `git diff --check` → 0.
