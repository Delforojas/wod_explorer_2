# Spec 297 - Copiar el WOD completo y evitar números sueltos en el esquema móvil

## Objetivo

1. El botón de copiar del detalle de WOD copia el WOD completo en texto plano (nombre, modalidad y estructura, contenido y reglas), no solo el nombre.
2. En móvil, el esquema de repeticiones («50 - 40 - 30 - 20 - 10») no deja un número o guion suelto en otra línea.

## Alcance (solo estos archivos)

`components/wodDetail/WodDetail.tsx`, `styles/wod-detail.css`, `components/wodDetail/WodDetail.test.tsx`. El mecanismo de copiado (`navigator.clipboard.writeText`, temporizador de 3 s, `role="status"`, gestión de errores), `getRepScheme`, las props y el resto de #296 no cambian.

## Comportamiento

- **Botón y avisos:** `aria-label="Copiar WOD"` (el botón no tiene `title`); éxito «WOD copiado», error «No se pudo copiar el WOD.» (también cuando no hay `navigator.clipboard.writeText`). `handleCopyName` pasa a `handleCopyWod` y llama a `writeText(formatWodForCopy(...))`.
- **`formatWodForCopy(wod)`** (pura, en el mismo archivo; líneas unidas con `\n`, sin líneas vacías):
  1. nombre;
  2. modalidad en mayúsculas y estructura unidas con « · » («FOR TIME · 10 min límite · 5 ciclos», «AMRAP · 20 min de trabajo»), o «… · Sin time cap» si no hay time cap ni rondas;
  3. con esquema: «50-40-30-20-10» y una línea «- Ejercicio» por movimiento, con el peso entre paréntesis (`formatItemWeight`: «- Thruster (43 / 29 kg)»); sin esquema: una línea por elemento con cantidad principal, nombre y datos secundarios entre paréntesis separados por comas («10 Back Squat (60 kg)», «400 m Run (120 s)»);
  4. reglas de progresión y de tiempo extra con el mismo texto que la vista.
  Los nombres de ejercicio se copian como vienen en los datos.
- **Reutilización:** para que la vista y el texto copiado compartan texto, se extraen `formatProgressionRule`, `formatTimeExtension` y `getSecondaryData` (mismas cadenas que antes); la vista usa los dos primeros.
- **Esquema en móvil:** `<p class="wod-detail-scheme" aria-label="50-40-30-20-10">` con un `<span aria-hidden="true">` por número («50 -», …, «10» sin guion final) separados por un espacio; `white-space: nowrap` en cada `<span>`, sin `overflow-wrap: anywhere`; `font-size: clamp(28px, 10vw, 44px)` en móvil y 66 px en escritorio. Los esquemas largos saltan de línea por grupos.

## Decisiones

- Los dos tests de #296 que buscaban «50 - 40 - 30 - 20 - 10» y «21 - 15 - 9» en el HTML se ajustan para leer el texto sin etiquetas, porque ahora cada número es un `<span>` (cambio exigido por esta Issue).
- `aria-label` en un `<p>` se mantiene tal como pide la Issue (sin `role` adicional).

## Criterios de aceptación

- [x] Solo se modifican los archivos de la tabla (más `specs/` y `.workflow/`); sin archivos nuevos.
- [x] «Copiar WOD» copia el WOD completo y avisa con «WOD copiado» (tests con Engine Builder, Annie, Cindy y peso en Fran).
- [x] Mecanismo de copiado, temporizador y errores sin cambios.
- [ ] En móvil (390 px) «50 - 40 - 30 - 20 - 10» cabe en una línea y ningún esquema deja un número suelto (manual).
- [x] `npm run lint`, `npm run test`, `npm run build` (test con los 2 fallos preexistentes de Legal/Privacy).

## Verificación manual

Annie y un esquema largo (21-18-15-12-9-6-3) a 360/390/430 px y escritorio; pegar el texto copiado en una nota o WhatsApp y comprobar su formato; lector de pantalla lee «50-40-30-20-10» de una vez.
