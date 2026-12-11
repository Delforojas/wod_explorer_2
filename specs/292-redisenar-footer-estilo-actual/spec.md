# Spec 292 - Rediseñar el footer con el estilo actual

## Objetivo

Footer con el lenguaje visual actual: banda turquesa de redes (LinkedIn, GitHub, Portfolio, Contacto), marca y lema con acento naranja, enlaces legales en una fila y barra inferior con copyright y botón «Configurar cookies». Sin enlaces de navegación de la app.

## Alcance (solo estos archivos)

- `frontend/src/components/layout/Footer.tsx`
- `frontend/src/styles/footer.css`
- `frontend/src/styles/footer.test.tsx`

## Comportamiento

- **Banda** (`nav` «Redes de Delfín Rojas», ≥ 48 px, degradado turquesa y bordes `rgba(45,212,191,.28)`): cada red es un enlace de ≥ 44 px con icono en cuadrado de 28 px (radio 8, fondo `rgba(45,212,191,.14)`, icono turquesa) y etiqueta en mayúsculas (12 px, 700, `.22em`, `#F5F5F4`), hover turquesa. Separador: punto naranja de 6 px.
- **Marquesina:** 4 copias idénticas del grupo (LinkedIn, GitHub, Portfolio, Contacto, mismo orden); la animación desplaza el 25 % (= una copia) sin saltos; se pausa con hover y con foco dentro; solo la primera copia es accesible (las demás `aria-hidden="true"` y enlaces `tabIndex={-1}`). Los datos de las redes salen de una constante (`SOCIAL_LINKS`) con las mismas URL, `target="_blank"`/`rel="noreferrer"` en las externas y `mailto:` sin ellos; se mantienen los `aria-label`.
- **Cuerpo:** `var(--color-footer-bg)` con resplandor naranja `radial-gradient(ellipse at 50% 120%, rgba(255,107,0,.16), transparent 60%)`. «WOD·EXPLORER» (Space Grotesk 18 px, punto naranja), lema «Entrena. Registra. <span>Supérate.</span>» (28 px móvil, 30 px escritorio, «Supérate.» naranja) y línea gris de 14 px. Legales («Sobre WOD Explorer», «Privacidad», «Aviso legal») en `nav` «Información de WOD Explorer»: una fila con salto de línea, 15 px, `#D4D4D8`, hover naranja, ≥ 44 px. Escritorio (≥ 900 px): `space-between`, `align-items: flex-end`, padding `40px 48px 24px`; móvil: columna con `gap: 22px`, padding `30px 20px 20px`.
- **Barra inferior:** línea `#1F1F23`, `padding-top: 18px`; «© 2026 DELFO» (12 px, `.14em`) y «Configurar cookies» como píldora de contorno (40 px, borde `#2A2A2E`, icono de galleta, hover con borde naranja): el mismo `<button>` con el mismo `onClick` (`wod:open-cookie-preferences`). `padding-bottom` incluye `env(safe-area-inset-bottom)` (#285).
- **Altura:** sin `height`/`min-height`/`max-height` fijos; la del contenido.
- **Movimiento reducido:** marquesina detenida; se muestra solo la primera copia, centrada y con salto de línea, para que las 4 redes sigan visibles.

## Decisiones

- Se elimina la capa aurora (verde) y la rejilla (azul/verde): fuera de la paleta actual. Solo queda el resplandor naranja.
- Color del copyright `#8A8A93` directamente: `#71717A` sobre `#080A0C` queda en ≈ 4,1:1 (< 4,5:1), el caso previsto por la Issue.
- La clase de la banda pasa de `delfo-footer__marquee` a `delfo-footer__band`. `preferences.css` (fuera de alcance) tiene dos reglas de `.delfo-footer__marquee` (fondo verde `rgb(33,88,88)` en `@supports not backdrop-filter` y `prefers-reduced-transparency`); quedan sin efecto, lo que evita que esos modos devuelvan la banda verde. Limpieza futura de esas reglas.
- Los iconos son `<img>` con `filter` para teñirlos de turquesa (aproximación de `#2DD4BF`); revisar el tono en pantalla.
- El botón «Configurar cookies» sale de la `nav` legal y pasa a la barra inferior.

## Criterios de aceptación

- [x] Solo se modifican los tres archivos de la tabla (más `specs/` y `.workflow/`).
- [x] URLs, enlaces, evento de cookies y rutas sin cambios (tests).
- [x] 4 redes en todas las copias, puntos naranjas, pausa con hover y una sola copia accesible (tests + CSS).
- [x] Lema con acento, legales en una fila y botón en píldora.
- [x] Sin altura fija; `padding-bottom` con zona segura (#285).
- [ ] Correcto a 360/390/430 px, tablet y escritorio (manual).
- [x] `npm run lint`, `npm run test`, `npm run build` (test con los 2 fallos preexistentes de Legal/Privacy).

## Verificación manual

- 360/390/430 px, tablet y escritorio (~320 px de alto en escritorio): banda, marca, legales y barra inferior.
- La marquesina corre sin saltos, se pausa con hover y Tab recorre cada red una sola vez.
- Con «Reducir movimiento»: banda estática con las 4 redes.
- iPhone: el footer llega al borde inferior respetando la zona segura (#285).
- «Configurar cookies» abre las preferencias.
- Tono turquesa de los iconos.
