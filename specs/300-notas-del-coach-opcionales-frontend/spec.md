# Spec 300 - «Notas del coach» opcionales en Crear/Editar WOD y detalle

## Objetivo

El frontend envía, lee y muestra el campo opcional `notes` que añadió el backend en #299 (`version.notes`, máx. 1000 caracteres, `null` si no hay).

## Alcance (solo estos archivos; ninguno nuevo)

`schemas/wodSchemas.ts`, `utils/wodDefinitionValidation.ts` (+ test), `pages/CreateWodPage.tsx`, `views/create-wod/CreateWodView.Types.ts` y `CreateWodView.tsx`, `styles/create-wod-form.css`, `views/my-wods/useMyWods.ts`, `MyWodsView.Types.ts`, `MyWodsView.tsx`, `pages/MyWodsPage.tsx`, `components/MyWodEditForm.tsx`, `components/wodDetail/WodDetail.tsx`, `styles/wod-detail.css` y los tests `WodDetail.test.tsx`, `MyWodsPage.test.tsx`, `useMyWods.test.tsx`, más los fixtures de `MyWodsViewProps` en `myWodsPresentation.test.tsx` y `wodDetailsPresentation.test.tsx` (solo añaden `editNotes` y `onEditNotesChange`, necesarios para que compile el tipo). Fuera de alcance: backend, lógica existente (validaciones de ejercicios, ítems, rutas, handlers).

## Comportamiento esperado

- **Esquema:** request `notes: z.string().max(1000).optional()`; response `notes: z.string().nullable().optional()`.
- **Validación:** error si `notes.trim()` supera 1000 caracteres; 1000 exactos es válido.
- **Crear WOD:** paso 3 «Notas del coach» tras «Ejercicios» y antes de la barra de envío; plegado por defecto con «+ Añadir notas del coach» (`aria-expanded`, `aria-controls`); al pulsarlo aparece el `textarea` (label «Notas del coach», 4 filas, `maxLength` 1000, contador «N / 1000», rojo suave desde 950, `aria-describedby`) y recibe el foco; «Quitar notas» vacía y pliega; abierto si ya hay texto. Petición: `notes: notes.trim() || undefined`. Resumen de la barra de envío sin cambios. Se limpia tras crear.
- **Editar WOD:** campo «Notas del coach (opcional)» (`form-field`, mismo contador y límite) al final de los datos generales, antes de «Ejercicios». Se carga con `wod.version.notes ?? ""`, se limpia al cerrar y se envía `editNotes.trim() || undefined`.
- **Detalle:** solo si hay notas, bloque «NOTAS DEL COACH» (eyebrow turquesa) con el texto en Inter 15 px y `white-space: pre-line`, tras la pizarra y antes de «Registrar resultado». Sin notas (`null`, ausente o vacío) no se renderiza nada.
- **Copiar WOD:** con notas, línea final `Notas del coach:` y debajo el texto tal cual; sin notas el texto es idéntico al actual.

## Criterios de aceptación

- [x] No se ha creado ningún archivo; solo se modifican los de la tabla (más `specs/` y `.workflow/`).
- [x] Ni el backend ni la lógica existente cambian; solo se añade `notes`.
- [x] Crear WOD tiene el paso 3 plegado por defecto con «+ Añadir notas del coach».
- [x] En Editar WOD se pueden ver, cambiar y borrar las notas.
- [x] El detalle muestra «Notas del coach» solo cuando hay notas; sin notas se ve igual que ahora.
- [x] «Copiar WOD» incluye las notas solo cuando existen.
- [ ] El WOD id 71 muestra sus notas en local (pendiente de comprobación manual).
- [x] `npm run lint`, `npm run test` y `npm run build` pasan en `frontend/`.

## Decisiones

- No existen tests de la vista/página de Crear WOD y no se pueden crear archivos: sus casos se comprueban con un test temporal que no se conserva, y se informa como limitación.
- Tampoco existe test de esquemas de WOD: los casos del esquema van en `wodDefinitionValidation.test.ts`.
- El estado de plegado del paso 3 es UI local de la vista (`useState` en un subcomponente dentro de `CreateWodView.tsx`); `notes` vive en la página.
