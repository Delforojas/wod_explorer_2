# Plan técnico: Issue #264 (revisión)

1. Extraer la rama pública de `HomeView` a `views/home/GuestLandingView.tsx`
   (props: `featuredStatus`, `featuredWods`, `featuredError`,
   `onRetryFeatured`). `HomeView` conserva el dashboard sin cambios y delega.
2. Reescribir hero (titular con `<span>` en «memoria», subtítulo, CTA, nota
   única), eliminar `home-guest-mark`.
3. Añadir `section.home-guest-benefits` con `<h2>` y `<ul>` de tres elementos
   (SVG decorativos `aria-hidden`), antes del catálogo.
4. Descubrimiento: cabecera «¿Buscas tu próximo WOD?» como único texto
   introductorio; se conservan categorías, destacados y panel de ejercicios.
5. Cierre: `home-value-panel` con frase, «Crear cuenta gratis» y «Iniciar
   sesión», último elemento de la página. Se retira el CTA «Crear cuenta»
   intermedio.
6. `home.css`: eliminar reglas de `home-guest-mark` (ya sin uso), añadir
   estilos de beneficios (lista vertical en móvil, tres columnas desde 800 px),
   nota y enlace de login; ajustar titular y espaciado del hero para que valor
   y CTA principal queden en el primer viewport móvil. Dashboard sin tocar.
7. Pruebas: actualizar `homePresentation.test.tsx` (titular, CTA y hrefs,
   ausencia de `home-guest-mark` y de textos eliminados, tres beneficios antes
   del catálogo, dos enlaces `/register`, estados, variante autenticada).

## Verificación

`npm run lint`, `npm run test`, `npm run build` en `frontend/`;
`git diff --check`. Línea base: `LegalView.test.tsx` y `PrivacyView.test.tsx`
ya fallan en esta rama sin cambios (commit `8f3c85e`), ajenos a la Issue.
Validación visual a 375–390 px, tablet y escritorio: manual.
