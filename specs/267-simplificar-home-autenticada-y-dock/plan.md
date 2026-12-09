# Plan técnico: Issue #267

1. `navigation.ts`: icono `search` y `mobileAuthNavigation` (Inicio, Explorar,
   Progreso, Mis WODs). `NavigationLinks.tsx`: path `search`.
2. `MobileNavigation.tsx` (rama autenticada): lista propia con `Link` y
   `aria-current` manual (la actividad depende de una tabla de rutas local, no
   de `NavLink`), índice de hueco (0..4) para `--dock-active-index`, botón «+»
   en el hueco 2, panel como hermano del `<nav>` (evita `transform`/`z-index` del
   dock). El estado del panel guarda la ruta en la que se abrió
   (`isOpen = openPath === pathname`) para cerrarse al navegar sin efectos de
   `setState`. Escape, velo, trampa de foco, foco inicial y devolución al «+».
   `useHideOnScrollDirection(isOpen)`.
3. `mobile-dock.css`: reglas `.mobile-navigation-auth` (píldora, activa
   transparente), `.mobile-dock-add` (56 px en un hueco de 60 px), panel
   (`.mobile-dock-sheet*`, velo, animación de subida) y reduced-motion. Las
   reglas de la variante de visitante no cambian.
4. `HomeView.tsx` (rama autenticada): nuevo marcado, fecha en español, iconos
   SVG locales (`HomeIcon`), mismas props, estados y funciones.
5. `home.css`: sustituir las dos capas de reglas `.home-dashboard*` /
   `.home-activity*` (bloque «DASHBOARD AUTENTICADO» y bloque «Dashboard
   personal») por un único bloque nuevo; el resto del archivo queda igual.
6. Tests: casos autenticados de `homePresentation.test.tsx` y del dock en
   `NavigationPlacement.test.tsx`. La aserción de «no añade pestañas de
   visitante» se concreta a «Progreso (requiere cuenta)», porque «Progreso» es
   ahora una etiqueta legítima del dock con sesión.

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; `git
status` sin archivos de código nuevos ni cambios en archivos prohibidos; el CSS
fuera de los selectores permitidos debe quedar idéntico a `HEAD`. Línea base:
Legal y Privacy ya fallan (commit `8f3c85e`), ajenos. Validación visual: manual.
