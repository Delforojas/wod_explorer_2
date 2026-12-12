# Plan 300

## Enfoque técnico

1. **Contrato:** `wodSchemas.ts` (request y response) y `validateWodDefinition` (error si `notes.trim().length > 1000`, path `notes`).
2. **Crear WOD:** estado `notes` en `CreateWodPage`, enviado como `notes.trim() || undefined`, reseteado tras crear; props `notes`/`onNotesChange` en `CreateWodView.Types.ts`; subcomponente local `CoachNotesStep` en `CreateWodView.tsx` con su estado `open` y un `ref` al `textarea` para el foco; estilos en `create-wod-form.css` (tarjeta del paso 3 como las de los pasos 1 y 2, botón de añadir como `.wod-exercises-add`, textarea, contador, «Quitar notas»).
3. **Editar WOD:** `editNotes` en `useMyWods` (carga, limpieza, petición) y paso de `editNotes`/`onEditNotesChange` por `MyWodsPage` → `MyWodsView.Types` → `MyWodEditForm` (campo con `form-field`, contador). El `textarea` ya tiene estilo global en `forms.css`.
4. **Detalle y copia:** bloque condicional en `WodDetail.tsx` antes de «Registrar resultado»; `formatWodForCopy` añade `Notas del coach:` + texto; estilos en `wod-detail.css`.
5. **Tests:** `WodDetail.test.tsx` (bloque, ausencia, copia con y sin notas), `useMyWods.test.tsx` y `MyWodsPage.test.tsx` (carga, `PUT` con notas, WOD sin notas), `wodDefinitionValidation.test.ts` (1000/1001 y esquema).

## Componentes afectados

Frontend únicamente. Contrato de API ya existente (#299), sin cambios.

## Verificación

- `cd frontend && npm run lint && npm run test && npm run build`.
- Test temporal (no conservado) de `CreateWodView` para los casos de Crear WOD.
- `git diff --check`; confirmar con `git status` que no hay archivos nuevos fuera de `specs/` y `.workflow/`.
