# Plan técnico: Issue #265

1. `GuestLandingView.tsx`: reorganizar el JSX en las seis secciones:
   - Hero: píldora (`p.home-eyebrow.home-guest-pill` con punto decorativo),
     titular/subtítulo/CTA/nota existentes y `div.home-guest-visual`
     (`aria-hidden`) con tarjeta de ejemplo, gráfica `<svg>` con
     `<polyline pathLength="1">` y etiqueta flotante. Filas con `<div>`, no
     `<li>`.
   - Cinta `div.home-guest-ticker` (`aria-hidden`): constante de movimientos
     renderizada dos veces (`span`), separadores `span` ✦.
   - Beneficios: antetítulo turquesa, `<li>` sin atributos (3) con
     `div.home-guest-mini` (`aria-hidden`) y texto.
   - Catálogo: fila superior (índice + categoría + flecha) y título abajo.
   - Destacados y cierre: misma lógica condicional y mismos enlaces; solo
     clases/estructura mínimas.
2. `home.css`: sustituir el bloque «Portada pública» (hasta el comentario
   «Dashboard personal») por la versión nueva con los mismos selectores
   permitidos, `@keyframes` (`home-guest-rise`, `home-guest-draw`,
   `home-guest-ticker`, `home-featured-loading` existente) y
   `@media` responsive (600, 1024, 480) y `prefers-reduced-motion`.
3. `homePresentation.test.tsx`: añadir un caso de visitante con las tres
   aserciones nuevas; casos autenticados intactos.

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; comprobar
con `git status` que no hay archivos de código nuevos y que `HomeView.tsx`,
`useHome.ts`, `HomeView.Types.ts` y `homePresentation.ts` no cambian. Línea
base: Legal y Privacy ya fallan en esta rama (commit `8f3c85e`), ajenos.
Validación visual a 390 px, tablet y escritorio: manual.
