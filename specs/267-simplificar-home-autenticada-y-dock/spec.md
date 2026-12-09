# Especificación: Issue #267

## Objetivo

Simplificar y modernizar la Home con sesión (`home-dashboard-page`) y el dock
móvil con sesión, con el mismo estilo que la landing (#265) y el dock público
(#266), sin tocar lógica de negocio.

## Alcance (solo estos archivos de código)

- `HomeView.tsx` (solo la rama autenticada), `home.css` (solo `.home-dashboard*`
  y `.home-activity*`), `navigation.ts` (export `mobileAuthNavigation`, icono
  `search`), `NavigationLinks.tsx` (path `search`), `MobileNavigation.tsx` (solo
  la rama autenticada), `mobile-dock.css` (variante autenticada, «+» y panel),
  y los casos autenticados de `homePresentation.test.tsx` y
  `NavigationPlacement.test.tsx`.
- Intactos: `useHome.ts`, `HomeView.Types.ts`, `homePresentation.ts`,
  `resultPresentation`, API, backend, rutas, auth, `GuestLandingView`, dock de
  visitante, `DesktopNavigation`, `mobilePrimaryNavigation`, `publicNavigation`,
  `personalNavigation`, `mobilePublicNavigation`. Sin archivos de código nuevos
  ni dependencias. Único estado nuevo: estado de interfaz del panel del «+».

## Home con sesión (orden)

1. **Saludo** sin tarjeta ni panel `WE`: antetítulo con la fecha de hoy en
   español (primera letra en mayúscula), «Hola, **{nombre}**» y «¿Qué entrenas
   hoy?».
2. **Registrar resultado**: un bloque con dos opciones lado a lado (apiladas
   <380 px): «Un WOD» → `/my-wod-results/new` (naranja) y «Un ejercicio» →
   `/exercise-results/new` (oscura con icono turquesa).
3. **Accesos rápidos** 2×2 (`<nav aria-label="Acciones de entrenamiento">`):
   Mis WODs `/my-wods`, **Mis marcas** `/my-exercise-results`, Crear WOD
   `/create-wod`, Historial `/history`, con icono SVG y una línea gris.
4. **Actividad reciente** con datos reales y los mismos estados: carga (3
   esqueletos con shimmer y texto «Cargando tu actividad...» para lectores),
   error con «Reintentar», vacío («Aún no has registrado nada» + botón
   «Registrar primer WOD» + «Explorar WODs») y lista en filas compactas con
   «Completado» turquesa / «En progreso» gris.
5. **Explorar**: «Ver todo →», Crosstraining y Hybrid lado a lado y tarjeta
   «Ejercicios» a todo el ancho (`/exercises`). Sin «Reto de hoy».

## Dock con sesión

Mismo sistema que #266 (cápsula de cristal, píldora turquesa deslizante,
`useHideOnScrollDirection`). 5 huecos: Inicio `/` (exacto), Explorar `/wods`
(activa en `/wods` y `/exercises`), «+» central, Progreso `/my-exercise-results`
(activa en `/my-exercise-results`, `/personal-bests`, `/history`), Mis WODs
`/my-wods` (activa en `/my-wods` y `/create-wod`). Sin pestaña activa, la
píldora se oculta.

El «+» es un `<button type="button">` naranja de 56 px,
`aria-label="Registrar resultado"`, `aria-expanded`, que abre un panel inferior
`role="dialog"` / `aria-modal` / `aria-labelledby` con «¿Qué quieres
registrar?», «Un WOD», «Un ejercicio» y «Cancelar», más velo. Se cierra con el
velo, Escape, al elegir opción o al cambiar de ruta; el dock no se oculta
mientras está abierto (`pinned`); el foco pasa al panel al abrir y vuelve al
«+» al cerrar.

## Accesibilidad y lenguaje

«Mis marcas» (Home) y «Progreso» (dock con sesión) sustituyen a «Benchmarks»
solo ahí (escritorio y `/my-exercise-results` no cambian). Texto base ≥16 px,
contraste AA, zonas táctiles ≥44 px, `:focus-visible`, iconos `aria-hidden`,
animaciones desactivadas con `prefers-reduced-motion`, sin scroll horizontal a
390 px.

## Criterios de aceptación

Los de la Issue #267: sin archivos de código nuevos; sin cambios en archivos de
lógica; landing, dock de visitante y escritorio idénticos; Home con el orden
indicado, sin panel `WE` ni CTA duplicados; dock de 5 huecos sin textos
cortados y «+» con panel; dock que se oculta al bajar y aparece al subir;
accesibilidad y reduced-motion; lint, test y build en verde.
