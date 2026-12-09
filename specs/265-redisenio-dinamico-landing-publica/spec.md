# Especificación: Issue #265

## Objetivo

Actualizar el diseño de la landing pública (`GuestLandingView`) para que sea
moderna, dinámica y fácil de recorrer, partiendo de los archivos y estilos
existentes. El mensaje aprobado en #264 («No entrenes de memoria») no cambia.

## Alcance (solo estos archivos de código)

- `frontend/src/views/home/GuestLandingView.tsx`: solo JSX y textos de
  presentación; mismas props, enlaces, estados (carga/error/vacío) y funciones.
- `frontend/src/styles/home.css`: solo selectores de la landing de visitante
  (`.home-guest*`, `.home-discovery`, `.home-section-heading`,
  `.home-category-card*`, `.home-featured*`, `.home-value-grid`,
  `.home-exercises-panel`, `.home-value-panel`) y sus `@keyframes`/`@media`.
  No se tocan `.home-page` ni `.home-dashboard*`.
- `frontend/src/views/home/homePresentation.test.tsx`: casos de visitante.
- `tokens.css`: solo si hace falta un token (se reutilizan los existentes).
- Fuera de alcance: `useHome.ts`, `HomeView.Types.ts`, `homePresentation.ts`,
  `HomeView.tsx`, Navbar, Footer, dock, API, backend, rutas, auth. Sin archivos
  de código nuevos ni dependencias.

## Comportamiento esperado (orden de secciones)

1. **Hero** sin aspecto de tarjeta, dos columnas en escritorio: píldora
   «Gratis · Explora sin registro» con punto turquesa; titular «No entrenes de
   **memoria.**» (`clamp(48px, 7vw, 88px)`, `line-height .98`, naranja en
   «memoria.»); subtítulo de #264 (máx. ~480 px); CTA «Crear cuenta gratis →»
   (`/register`) y «Ver WODs» (`/wods`) más grandes, con hover de elevación y
   sombra naranja; microtexto «Puedes explorar sin registrarte.»; ilustración
   decorativa (`aria-hidden`) con datos de ejemplo («EJEMPLO · TU PROGRESO EN
   FRAN», «3:48», «−24 s», gráfica SVG que se dibuja, filas «Back squat · 120 kg
   PR» y «Cindy · 18 rondas», etiqueta «¡Nueva marca personal!»).
2. **Cinta de ejercicios** `aria-hidden` bajo el hero: nombres de movimientos
   en `<span>` (nunca `<li>`), separadores ✦ naranjas, desplazamiento infinito
   CSS (~28 s).
3. **Beneficios**: antetítulo turquesa «CÓMO FUNCIONA»; mismo título; exactamente
   3 `<li>` con los mismos textos como tarjetas (3 columnas en escritorio, 1 en
   móvil) con mini-visual decorativa (formulario, barras, tarjeta de WOD);
   elevación y borde naranja al hover.
4. **Catálogo**: Crosstraining naranja a todo color y Hybrid turquesa a todo
   color (texto `#0B0B0C`), altura mínima 260 px, mismos enlaces.
5. **WODs destacados**: mismos estados; esqueleto con shimmer; `.home-featured-
   loading` solo para lectores de pantalla; tarjetas `#141416`, radio 24 px.
6. **Ejercicios y cierre**: panel de ejercicios a todo el ancho con antetítulo
   turquesa; cierre en bloque naranja centrado, botón negro «Crear cuenta
   gratis →» y enlace «¿Ya tienes cuenta? Iniciar sesión». Exactamente 2
   enlaces a `/register` en toda la landing.
7. **Movimiento**: entrada escalonada del hero (0/120/240/400 ms), gráfica que
   se dibuja, cinta, shimmer y elevaciones; todo desactivado con
   `prefers-reduced-motion` (la gráfica queda dibujada).

## Accesibilidad

Ilustraciones, cinta y mini-visuales `aria-hidden`; se conservan `aria-
labelledby`, `role="status"`, `role="alert"` y `aria-live`; contraste AA
(`#0B0B0C` sobre naranja/turquesa); foco visible; sin scroll horizontal a
390 px (cinta con `overflow: hidden`).

## Criterios de aceptación

Los de la Issue #265: sin archivos de código nuevos; lógica y archivos
prohibidos intactos; Home autenticada igual; hero completo con gráfica
animada; cinta en bucle que se detiene con movimiento reducido; beneficios en
3 tarjetas con mini-visual; Crosstraining naranja / Hybrid turquesa; shimmer al
cargar; cierre naranja con 2 enlaces de registro en total; sin scroll
horizontal a 390 px; animaciones con `prefers-reduced-motion`; lint, test y
build en verde; tests de visitante existentes siguen pasando más las nuevas
aserciones (sin «WOD EXPLORER 2.0», ilustración con `aria-hidden` y «EJEMPLO»,
cinta con `aria-hidden` y sin `<li>`).
