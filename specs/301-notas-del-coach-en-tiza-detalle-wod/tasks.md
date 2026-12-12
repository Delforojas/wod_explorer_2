# Tasks 301

- [x] T1. `WodDetail.tsx`: quitar el título del bloque de notas. Depende de: ninguna.
- [x] T2. `wod-detail.css`: estilo de tiza para las notas y eliminar `.wod-detail-notes-eyebrow`. Depende de: ninguna.
- [x] T3. `WodDetail.test.tsx`: ajustar los tests de notas. Depende de: T1.
- [x] T4. Verificación: lint, test, build, `git diff --check` y sin archivos nuevos. Depende de: T1-T3.

Verificación (frontend/): `npm run lint` → 0; `npm run build` → 0; `npm run test` → 316 pasan y 2 fallan (Legal y Privacy, preexistentes y ajenos: «borrador informativo»); `git diff --check` → 0.
