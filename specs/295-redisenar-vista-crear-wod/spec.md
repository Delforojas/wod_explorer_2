# Spec 295 - Rediseñar la vista Crear WOD con el estilo actual

## Objetivo

`/create-wod` en una columna centrada de 720 px con el lenguaje de Registrar resultado y Mis WODs: cabecera con acento, dos pasos (1 Configuración, 2 Ejercicios), modalidad en tarjetas-píldora, estado vacío con el CTA dentro, tarjetas de ejercicio con nombre y barra de envío clara.

## Alcance (solo estos archivos)

`views/create-wod/CreateWodView.tsx`, `styles/create-wod-form.css`, `styles/wod-configuration.css`, `styles/wod-exercises-list.css`, `styles/wod-exercise-card.css`. No se tocan `CreateWodPage.tsx`, `CreateWodView.Types.ts`, props, handlers, validaciones, ni `views/create-wod/components/` (sin uso). No hay tests de esta vista (no se creó ninguno: la Issue no permite archivos nuevos).

## Comportamiento

- **Página:** `max-width: 720px` centrada, `gap: var(--space-5)`, `padding: var(--space-2) var(--space-5) var(--space-8)`, fondo transparente. Enlace «‹ Mis WODs» a `/my-wods` (estilo `.wr-back`). Cabecera: eyebrow turquesa «WOD PERSONAL», h1 «Crea tu <span>WOD</span>» (32 px escritorio / 28 px móvil, span naranja) y la descripción nueva. Alertas `role="alert"`/`role="status"` con los colores de la Issue; carga con `role="status"`.
- **Tarjetas de paso** (`aria-labelledby`): `#141416`, borde `#232327`, radio 20, padding 24 (20 px en móvil), `gap: 20px`; círculo numerado de 28 px (`rgb(255 107 0 / 12%)`, `#FF7A1A`), eyebrow 11 px `#71717A` («CONFIGURACIÓN», «COMPOSICIÓN»), h2 de 20 px y párrafo descriptivo de 14 px.
- **Campos:** label 13 px/600 `#D4D4D8`; input/select de 48 px y 16 px de texto, fondo `#0B0B0C`, borde `#2A2A2E`, radio 12, hover `#3F3F46`, foco con borde naranja y contorno turquesa; chevron `#A1A1AA`; rejilla de 2 columnas desde 640 px con el nombre a ancho completo. Selectores `.create-wod-form …` para prevalecer sobre las reglas genéricas de `forms.css` (compartido, sin tocar).
- **Modalidad:** `<fieldset>` + `<legend>Modalidad</legend>` con tres radios `name="type"` («For Time», «AMRAP», «EMOM», con pista) que llaman a `onTypeChange` con el mismo valor; `id="type"` en el primer radio; tarjetas de 64 px con estados reposo/hover/seleccionada/foco. Los campos por modalidad (`rounds`, `time-cap`) no cambian; pista «En segundos · 600 = 10 min» bajo los segundos.
- **Ejercicios:** contador neutro que pasa a turquesa con ≥ 1; estado vacío único (borde discontinuo, icono «+», «Añade tu primer movimiento», texto) con el botón «+ Añadir ejercicio» dentro (mismo `onAddExercise` y `disabled={exercises.length === 0}`); con ejercicios, ese botón va debajo como píldora de contorno de 48 px. Tarjeta de ejercicio (`#0B0B0C`, borde `#232327`, radio 16): número, nombre del ejercicio elegido (o «Ejercicio N»), «N / total», selector a todo el ancho y cantidades en 2 columnas desde 640 px, y «Eliminar ejercicio» fantasma de 40 px con icono de papelera (mismo `onClick`).
- **Envío:** barra con el resumen («For Time · 3 rondas · 2 ejercicios»; partes vacías omitidas) y «Crear WOD» (48 px, `min-width: 200px`, 100 % en móvil, naranja; hover `#FF7A1A` + `translateY(-1px)`). Desactivado (`items.length === 0 || submitting`): `#1C1C1F`, borde `#2A2A2E`, texto `#71717A`, `cursor: not-allowed`; con `items.length === 0` se muestra «Añade al menos un ejercicio para crear el WOD» (`aria-describedby`). Enviando: «Creando...».
- **Movimiento reducido:** sin transiciones ni `translate`.

## Decisiones

- Nombre y pistas de las tarjetas-píldora y número de paso comparten estilo (`.create-wod-step-number` en `create-wod-form.css`).
- En el estado vacío, el botón de añadir se muestra como CTA naranja (la Issue solo exige que esté dentro); con ejercicios es la píldora de contorno indicada.
- El «+» del botón no es `aria-hidden` para que el nombre accesible siga siendo «+ Añadir ejercicio».
- Reglas de `preferences.css` para `.wod-configuration`/`.wod-exercises-list` (fondo de respaldo) no se tocan: los selectores `.create-wod-form .wod-…` tienen más especificidad.

## Criterios de aceptación

- [x] Solo se modifican los archivos de la tabla (más `specs/` y `.workflow/`); sin archivos nuevos.
- [x] `CreateWodPage.tsx`, tipos, handlers y validaciones sin cambios.
- [x] Columna de 720 px, cabecera actual y enlace «‹ Mis WODs».
- [x] Modalidad en tres píldoras que llaman a `onTypeChange` y cambian los campos como antes.
- [x] Un único estado vacío con el CTA dentro; tarjetas con el nombre del ejercicio.
- [x] «Crear WOD» claro en activo, desactivado con pista y enviando.
- [ ] Bien a 390, 768, 1280 y 1920 px (manual).
- [x] `npm run lint`, `npm run test`, `npm run build` (test con los 2 fallos preexistentes de Legal/Privacy).

## Verificación manual

Crear un WOD de cada modalidad (For Time con rondas y tiempo; AMRAP y EMOM con duración) con varios ejercicios de distinto tipo de medición; comprobar píldoras con teclado (flechas), estado vacío, eliminar ejercicio, botón desactivado y su pista, error y éxito, y los anchos 390/768/1280/1920. Prueba automática puntual: se ejecutó un test temporal en jsdom (eliminado) que cubrió h1, enlace, estado vacío con un único botón, píldoras y `onTypeChange`, hint con `aria-describedby`, tarjeta con nombre y resumen.
