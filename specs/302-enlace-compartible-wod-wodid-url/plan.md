# Plan 302

## Enfoque técnico

1. **`WodsPage.tsx`:** `useSearchParams` con `setSearchParams`. Id solicitado = `wodId` de la URL validado con `/^\d+$/` y > 0. Estado `loadedWod` y `failedWodId`; el WOD mostrado y el error se derivan (`loadedWod` solo si su id coincide con la URL; error si el id es inválido o coincide con `failedWodId`). Un único `useEffect([requestedWodId])` carga con el control `isLatestRequest` ya existente. `onSelectWod` y `handleBack` solo actualizan la URL con la forma funcional de `setSearchParams` (conserva el resto de parámetros).
2. **`useMyWods.ts`:** misma derivación; `handleSelectWod` pasa a escribir `wodId` y la carga ocurre en el efecto; `handleEditWod` descarta el WOD cargado sin tocar la URL; cancelar/guardar la edición, `handleBack` y el borrado del WOD abierto quitan `wodId` (con `replace` cuando no es una acción de navegación del usuario).
3. **`WodDetail.tsx`:** icono y botón «Compartir WOD» antes de «Copiar WOD»; `handleShareWod` (share nativo → portapapeles → aviso) reutilizando `showCopyFeedback`.
4. **`wod-detail.css`:** `.wod-detail-share` comparte las reglas de `.wod-detail-copy` (tamaño, borde, icono, hover, foco, transición); contenedor de los dos botones en la fila del título.
5. **Tests:** `WodDetail.test.tsx` (compartir con/sin `navigator.share`, `AbortError`, sin portapapeles), `useMyWods.test.tsx` y `MyWodsPage.test.tsx` (envueltos en `MemoryRouter`; montaje con `?wodId=`, abrir/volver, edición sin cambio de URL). Explorar WODs: test temporal no conservado.

## Componentes afectados

Solo el frontend. Sin cambios de API, rutas ni permisos.

## Verificación

- `cd frontend && npm run lint && npm run test && npm run build`.
- Test temporal de `WodsPage` (URL al abrir/volver, Atrás/Adelante, `?wodId=71`, `abc`, `99999`, conservar parámetros, una sola petición).
- `git diff --check` y `git status` (sin archivos nuevos fuera de `specs/` y `.workflow/`).
