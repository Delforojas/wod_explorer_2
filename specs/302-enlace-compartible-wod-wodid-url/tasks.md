# Tasks 302

- [x] T1. `WodsPage.tsx`: URL como fuente del WOD abierto. Depende de: ninguna.
- [x] T2. `useMyWods.ts`: lectura y escritura de `?wodId=`. Depende de: ninguna.
- [x] T3. `WodDetail.tsx` y `wod-detail.css`: botón «Compartir». Depende de: ninguna.
- [x] T4. Tests de `WodDetail`, `useMyWods` y `MyWodsPage`. Depende de: T2, T3.
- [x] T5. Comprobar Explorar WODs con un test temporal (no se conserva). Depende de: T1.
- [x] T6. Verificación: lint, test, build, `git diff --check` y sin archivos nuevos. Depende de: T1-T5.

Verificación (frontend/): `npm run lint` → 0; `npm run build` → 0; `npm run test` → 337 pasan y 2 fallan (Legal y Privacy, preexistentes y ajenos: «borrador informativo»); test temporal de `WodsPage` → 8/8 (no se conserva); `git diff --check` → 0.
