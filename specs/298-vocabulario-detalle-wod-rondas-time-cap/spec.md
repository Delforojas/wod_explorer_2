# Spec 298 - Vocabulario del detalle de WOD: «rondas» y «Time cap X min» / «X min»

## Objetivo

La estructura junto a la modalidad usa el vocabulario del box, tanto en la vista como en el texto de «Copiar WOD» (#297).

## Alcance (solo estos archivos)

`components/wodDetail/WodDetail.tsx` y `components/wodDetail/WodDetail.test.tsx`. Datos, props, mecanismo de copiado, estilos y el resto de #296/#297 no cambian (no se toca el CSS).

## Comportamiento

`formatWodStructure(version): string[]` (pura, en `WodDetail.tsx`), usada por la vista y por `formatWodForCopy`:

- FOR TIME con `timeCapSeconds`: «Time cap 10 min» (`formatTime` tal cual); AMRAP/EMOM: solo «20 min».
- `rounds`: «1 ronda» / «N rondas» en todas las modalidades; desaparece «ciclos».
- Sin duración ni rondas: ninguna parte (se eliminan «Time cap —» y «Sin time cap»).
- Vista: partes separadas con « · » dentro de la estructura; «Time cap» en gris y el valor en `<span>` (blanco, 600, por el CSS existente). Si no hay partes no se pinta la estructura (queda la píldora).
- Copia: `MODALIDAD · parte · parte` (p. ej. `FOR TIME · Time cap 10 min · 5 rondas`; `FOR TIME` si no hay partes).

## Decisiones

- Para no tocar el CSS, las partes van dentro de un `<div>` (el selector `.wod-detail-structure span` solo alcanza a los valores): el prefijo «Time cap » y los separadores quedan en gris heredado.
- El valor «10 min» sigue siendo un solo `<span>`; «5 rondas» entero en blanco.

## Criterios de aceptación

- [x] Ningún archivo nuevo; solo los de la tabla (más `specs/` y `.workflow/`).
- [x] «ciclos» desaparece de vista y copia; se usa «ronda»/«rondas».
- [x] For Time muestra «Time cap X min»; AMRAP/EMOM solo «X min».
- [x] Vista y copia usan `formatWodStructure`.
- [x] `npm run lint`, `npm run test`, `npm run build` (test con los 2 fallos preexistentes de Legal/Privacy).
