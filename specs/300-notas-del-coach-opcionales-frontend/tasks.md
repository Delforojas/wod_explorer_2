# Tasks 300

- [x] T1. Esquema y validación de `notes` (+ test de validación y esquema). Depende de: ninguna.
- [x] T2. Crear WOD: estado en la página, props, paso 3 en la vista y estilos. Depende de: T1.
- [x] T3. Editar WOD: `useMyWods`, `MyWodsPage`, tipos, vista y `MyWodEditForm`. Depende de: T1.
- [x] T4. Detalle: bloque «Notas del coach», copia y estilos. Depende de: T1.
- [x] T5. Tests de detalle, `useMyWods` y `MyWodsPage`. Depende de: T3, T4.
- [x] T6. Comprobar Crear WOD con un test temporal (no se conserva). Depende de: T2.
- [x] T7. Verificación: lint, test, build, `git diff --check` y sin archivos nuevos. Depende de: T1-T6.

Verificación (frontend/): `npm run lint` → 0; `npm run build` → 0; `npm run test` → 316 pasan y 2 fallan (Legal y Privacy, preexistentes: fallan igual en un HEAD limpio, texto «borrador informativo»); test temporal de Crear WOD → 6/6 (no se conserva); `git diff --check` → 0.
