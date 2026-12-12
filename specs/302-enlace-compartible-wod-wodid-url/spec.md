# Spec 302 - Enlace compartible a un WOD (`?wodId` en la URL) y botón «Compartir»

## Objetivo

Que la URL refleje el WOD abierto (`/wods?wodId=<id>`, `/my-wods?wodId=<id>`) y que el detalle ofrezca un botón «Compartir» con ese enlace.

## Alcance (solo estos archivos; ninguno nuevo)

`frontend/src/pages/WodsPage.tsx`, `frontend/src/views/my-wods/useMyWods.ts`, `frontend/src/components/wodDetail/WodDetail.tsx`, `frontend/src/styles/wod-detail.css` y los tests `WodDetail.test.tsx`, `MyWodsPage.test.tsx` y `useMyWods.test.tsx`. Fuera de alcance: API (`getWods`, `getWodById`), permisos, rutas de `App.tsx`, el resto del detalle (pizarra, notas, «Copiar WOD», «Registrar resultado») y el backend. Se usa el formato existente `?wodId=<id>`; no hay rutas nuevas.

## Comportamiento esperado

- **Explorar WODs:** `onSelectWod(id)` escribe `wodId` en la URL (conservando los demás parámetros) y la carga ocurre en el `useEffect` que reacciona al id de la URL, sin pedir dos veces el mismo WOD. «Volver» quita `wodId`. Atrás/Adelante del navegador cierran/abren el WOD. Un `wodId` inválido (`abc`) o inexistente (`99999`) muestra el error existente «No se pudo cargar el WOD» sin quedarse cargando.
- **Mis WODs:** `useMyWods` lee `?wodId=` al montar y abre ese WOD; al abrir lo escribe; al volver, al borrar el WOD abierto o al terminar de editar lo quita. Durante la edición la URL no cambia. Los WODs personales siguen siendo privados (la API decide).
- **Botón «Compartir»:** a la izquierda de «Copiar WOD», botón de icono redondo de 44 × 44 px (borde `#2A2A2E`, icono 18 px `#A1A1AA`, hover borde `#3F3F46` e icono `#F5F5F4`, foco turquesa), `aria-label="Compartir WOD"`. Enlace: `${origin}${pathname}?wodId=<id>`. Con `navigator.share`: se abre el menú nativo con `{ title, text: "<nombre> · WOD Explorer", url }`; `AbortError` no muestra nada. Si no existe o falla por otro motivo: `clipboard.writeText(url)` y aviso «Enlace copiado» (`role="status"`, 3 s, el mismo que «Copiar WOD»). Sin portapapeles: «No se pudo copiar el enlace.». «Copiar WOD» no cambia.

## Criterios de aceptación

- [x] No se ha creado ningún archivo; solo se modifican los de la tabla (más `specs/` y `.workflow/`).
- [x] Al abrir un WOD en Explorar WODs la URL es `/wods?wodId=<id>` y ese enlace abre directamente el WOD.
- [x] «Volver» y Atrás del navegador vuelven a la lista y quitan `wodId`.
- [x] Mis WODs se comporta igual, solo para el dueño.
- [ ] «Compartir» abre el menú nativo cuando existe, copia el enlace si no, y no muestra error si se cancela (probado con `navigator.share` simulado; pendiente de comprobación manual en un móvil real).
- [x] La API, los permisos y el resto del detalle no cambian.
- [x] `npm run lint`, `npm run test` y `npm run build` pasan en `frontend/`.

## Decisiones

- El WOD abierto se deriva de la URL (el estado solo guarda el WOD cargado); así Atrás/Adelante funcionan sin estado duplicado.
- `WodsView` y `MyWodsView` (fuera de alcance) muestran solo el error, sin la lista, cuando hay `error`: es el comportamiento actual y se conserva; se informa como limitación.
- No existe ningún test de `WodsPage`/`views/wods` para la selección y no se pueden crear archivos: los casos de Explorar WODs se comprueban con un test temporal que no se conserva.
- `useMyWods` pasa a usar `useSearchParams`, por lo que sus tests se envuelven en `MemoryRouter`.
