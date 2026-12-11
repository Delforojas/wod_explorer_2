# Spec 296 - Detalle de WOD en formato pizarra

## Objetivo

Vista minimalista del WOD: solo las repeticiones y los ejercicios se escriben en letra de tiza (Caveat, mayúsculas, sin fondo ni subrayados); cabecera, modalidad, time cap y botones usan la letra y el estilo de la app. Annie pasa de 10 filas a «50 - 40 - 30 - 20 - 10» + «– DOUBLE UNDER» + «– SIT-UP».

## Alcance (solo estos archivos)

`components/wodDetail/WodDetail.tsx`, `styles/wod-detail.css`, `frontend/index.html` (Caveat 600 y 700 en la misma URL de Google Fonts, sin otro `<link>`), `components/wodDetail/WodDetail.test.tsx`. Props de `WodDetailLayoutProps`, copiado del nombre, condición y rutas de «Registrar resultado» y los envoltorios (`wodFilter/WodDetail.tsx`, `MyWodDetail.tsx`) no cambian.

## Comportamiento

- **Página:** columna centrada de 640 px, `gap: 20px`, fondo transparente. «Volver» (mismo `<button>` y `onBack`) como enlace de texto de 14 px/600 `#A1A1AA`, 44 px, foco turquesa. Eyebrow turquesa (prop `eyebrow`). `<h1>` en `--font-display`, 34 px móvil / 40 px escritorio. `description` ya no se muestra (la prop se conserva en la interfaz).
- **«Copiar nombre»:** mismo `<button>`/`onClick`, de icono (44 px, redondo, borde `#2A2A2E`, `aria-label="Copiar nombre"`); «Copiado» / «No se pudo copiar el nombre.» con `role="status"` (12 px/600 `#5EEAD4`).
- **Fila de modalidad:** píldora de 32 px con `formatWodType` en mayúsculas (CSS `text-transform`, el texto del marcado sigue siendo «For Time»), naranja; estructura a la derecha («10 min límite» / «20 min de trabajo», «5 ciclos»), o «Time cap —» si no hay `timeCapSeconds` ni `rounds`. Línea inferior `rgb(237 237 230 / 12%)`.
- **Tiza:** sin fondo ni marco, Caveat en mayúsculas (`letter-spacing: .02em`), `#C9C9C2`, `line-height: 1`; filtro SVG en línea `#wod-chalk` (`feTurbulence` 1.2/2 octavas + `feDisplacementMap` 1.2 + máscara de grano con `feColorMatrix` alpha `-1.1 1.5` + `feComposite in`) aplicado solo a la línea del esquema y a la lista (si el navegador no aplica el filtro, queda Caveat limpia).
- **`getRepScheme(composition)`** (función pura de formato en `WodDetail.tsx`): `null` con < 2 elementos, si `length % k ≠ 0` o hay < 2 bloques, si un bloque no repite los mismos ejercicios en el mismo orden, si algún elemento no tiene reps o las reps difieren dentro del bloque, si hay `distanceM`/`calories`/`durationSeconds`, o si el peso (`weightKg` + `prescriptions`) de un ejercicio cambia entre bloques. Si encaja devuelve `{ reps, movements }`.
- **Con esquema:** `<p class="wod-detail-scheme">` («50 - 40 - 30 - 20 - 10», 44 px móvil / 66 px escritorio, 700) y `<ol>` con cada ejercicio una vez («– DOUBLE UNDER», 32/42 px, 600, `gap: 6px`); peso al lado en Caveat pequeño (22/28 px, opacidad .7): «43 / 29 kg» (hombre / mujer redondeados desde `prescriptions`) o «60 kg».
- **Sin esquema:** una línea por elemento en orden: cantidad principal en Caveat 700 naranja `#FF8A3D` (`min-width: 46px`, `class="wod-detail-primary"`), nombre en tiza y datos secundarios (peso, reps, distancia, calorías, duración, «Hombres X kg» / «Mujeres Y kg») como hoy, en Caveat pequeño. Lista `<ol>`, nombres largos con salto de línea.
- **Reglas** (`progressionRule`, `timeExtension`): mismo texto y clase `wod-detail-rule`, Inter 14 px `#A1A1AA` con icono de información de 16 px.
- **Registrar resultado:** mismo `<Link className="wod-detail-register">` (ruta y condición iguales), píldora naranja de 48 px (`padding: 0 28px`, hover `#FF7A1A`). Escritorio: bajo el bloque, a la izquierda. < 900 px: ancho completo, `position: sticky` con `bottom: calc(100px + env(safe-area-inset-bottom))` y sombra; la página reserva espacio abajo (`170px` + zona segura).
- **Movimiento reducido:** sin transiciones.

## Decisiones

- **«← Volver»:** se mantiene la flecha «←» y el nombre accesible «← Volver» porque `MyWodsPage.test.tsx` (fuera de la tabla) lo busca; el diseño pedía «‹».
- **Estructura:** «10 min límite» y «5 ciclos» siguen como texto contiguo (los tests buscan esa cadena), por lo que se estilan completos en `#F5F5F4`/600 en vez de separar el valor del resto.
- **`getRepScheme` no se exporta:** la regla `react-refresh/only-export-components` lo impide; se prueba a través del componente.
- **Botón «Volver arriba»:** el CTA fijo móvil ocupa su misma franja; `wod-detail.css` lo sube a `160px` con `body:has(.wod-detail-register)` solo en < 900 px para que no se solapen.
- Se elimina el `<h2>` «Prescripción» (la sección lleva `aria-label="Prescripción"`) por minimalismo.
- Las clases `.wod-detail` de `wod.css`/`resources.css` son otras y no se tocan.

## Criterios de aceptación

- [x] Solo se modifican los archivos de la tabla (más `specs/` y `.workflow/`); sin archivos nuevos.
- [x] Props, copiado, visibilidad y rutas de «Registrar resultado» y envoltorios sin cambios (tests existentes).
- [x] Annie: «50 - 40 - 30 - 20 - 10» + cada ejercicio una vez (test); tiza en mayúsculas sin fondo (CSS).
- [x] Modalidad y time cap con la letra de la app; «Time cap —» sin datos (test).
- [x] Sin esquema: lista «cantidad + ejercicio» con `wod-detail-primary` (tests existentes y de caída).
- [x] Caveat en la URL de Google Fonts existente.
- [ ] En móvil el CTA queda fijo sobre el dock sin tapar contenido; 360/390/430/tablet/escritorio (manual).
- [x] `npm run lint`, `npm run test`, `npm run build` (test con los 2 fallos preexistentes de Legal/Privacy).

## Verificación manual

Annie, Fran (con pesos), Cindy, un EMOM y un WOD con distancia/calorías/duración en Explorar WODs y en Mis WODs; aspecto de la tiza (filtro) y Caveat cargada; copiar nombre (éxito y error); CTA fijo sobre el dock en móvil sin tapar el final del contenido ni el botón «Volver arriba»; escritorio con el CTA bajo el bloque.
