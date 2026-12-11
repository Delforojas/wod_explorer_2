# Spec 293 - Rediseñar la barra lateral de escritorio

## Objetivo

Barra lateral (≥ 900 px) alineada arriba, con botón principal «+ Registrar resultado», grupos con etiqueta (EXPLORAR, TU ENTRENO), elementos de 44 px en dos columnas uniformes y cuenta anclada abajo con el nombre de usuario. Se mantiene y extiende el hover naranja de toda la barra (#291).

## Alcance

`NavigationLinks.tsx`, `DesktopNavigation.tsx`, `navigation.ts`, `Navbar.tsx`, `UserMenu.tsx`, `navigation.css`, `NavigationPlacement.test.tsx`, `AuthActions.test.tsx`. No hizo falta tocar `my-exercise-results.css` (el menú de Progreso conserva su marcado y clases). Sin cambios de rutas, autenticación, cierre de sesión ni `activePaths`; dock y cabecera móvil intactos.

## Comportamiento

- **Estructura:** logo (`padding: 0 8px`) → «+ Registrar resultado» (solo con sesión) → grupo «EXPLORAR» (Inicio, Ejercicios, WODs) → grupo «TU ENTRENO» (Mis WODs, Progreso) → espacio flexible → cuenta o bloque de visitante. `.navbar-header`: `gap: 22px; padding: 28px 16px 20px`; el menú ya no se centra en vertical. `.navbar-actions` (`margin-top: auto`) lleva la línea superior `#1F1F23` y `padding-top: 16px`; vacío (p. ej. visitante en /login) se oculta.
- **Datos:** `navigation.ts` exporta `exploreNavigation` (= `publicNavigation`) y `trainingNavigation` (Mis WODs + Progreso con `activePaths`) a partir de los datos existentes; el dock y `mobilePrimaryNavigation` no cambian.
- **Grupos:** `div role="group" aria-labelledby` con la etiqueta (`aria-hidden`, Inter 11 px, 600, `.14em`, `#71717A`, `padding: 0 12px 6px`). Visitante: «TU ENTRENO» contiene los dos enlaces bloqueados a `/register` con `aria-label="… (requiere cuenta)"` y candado a la derecha; se elimina el `hr` `desktop-nav-divider` (y su CSS).
- **Elementos:** 44 px, `padding: 0 12px`, `gap: 12px`, radio 12, 15 px/500, reposo `#D4D4D8`, hover `rgba(255,255,255,.06)` + `#F5F5F4`, activo `rgba(255,107,0,.12)` + `#FF7A1A` + 600, sin borde; icono hereda el color del texto.
- **`RegisterResultMenu({ variant })`** (exportado en `NavigationLinks.tsx`): lo usan `ProgressHeader` (`variant="progress"`, marcado, clases, texto «+ Registrar» y opciones sin cambios) y la barra lateral (`variant="sidebar"`): píldora naranja de 44 px con «+» y «Registrar resultado», `aria-haspopup="menu"`, `aria-expanded`, `aria-controls` (id con `useId`), menú `role="menu"` con «Un WOD» (`/my-wod-results/new`) y «Un ejercicio» (`/exercise-results/new`), desplegado debajo del botón dentro de los 248 px (no se sale de la barra ni lo recorta el `overflow` de la cabecera), oscuro (`#141416`). Foco a la primera opción al abrir; Escape cierra y devuelve el foco al botón; clic fuera cierra.
- **Cuenta:** `UserMenu` añade `.user-menu-text` con `.user-menu-name` (solo si hay `username`) sobre «Mi cuenta». En móvil el nombre se oculta y `.user-menu-text` es `display: contents` (aspecto actual); en escritorio botón de 52 px, avatar 36 px, nombre 14 px/600 `#F5F5F4`, «Mi cuenta» 12 px `#A1A1AA`, chevron a la derecha.
- **Visitante:** `Navbar.tsx` añade la frase «Guarda tus resultados y tus PR. Gratis.» (`.navbar-guest-note`, 13 px `#A1A1AA`, solo escritorio, oculta en /login y /register junto con los botones) sobre «Crear cuenta» e «Iniciar sesión» (mismos enlaces).
- **Hover/teclado naranja (#291, `:is(:hover, :has(:focus-visible))`):** barra naranja; logo, elementos, nombre y «Mi cuenta» en negro; etiquetas y frase de visitante `rgba(11,11,12,.6/.75)`; candados al 60 %; línea inferior `rgba(0,0,0,.25)`; botón de registro en píldora negra con texto `#FF7A1A`; activo en píldora negra con texto naranja; avatar negro con inicial naranja; «Crear cuenta» negro con texto naranja; «Iniciar sesión» con contorno y texto negros; foco visible negro. Los menús (cuenta y registro) conservan su estilo oscuro. Transición de 200 ms solo con `prefers-reduced-motion: no-preference`.

## Decisiones

- **Etiquetas del menú:** la Issue pide «Un WOD»/«Un ejercicio» (como el dock) y a la vez que Progreso quede «sin cambios visibles» y «con las mismas opciones» (su test busca «Resultado de WOD»/«Marca de ejercicio»). Se resuelve con una opción por variante: la barra lateral usa «Un WOD»/«Un ejercicio»; Progreso conserva sus textos. Si se prefiere unificar, es un cambio de una constante más el test de `HistoryView`.
- **`:has(:focus-visible)`** en lugar de `:focus-within` (ver #291).
- **Visitante en `Navbar.tsx`:** la frase vive en `Navbar.tsx` (en la tabla) y no en `AuthActions`, que no está en el alcance y se usa también en la cabecera móvil.
- **Menú de registro debajo del botón**, no a la derecha, para no salir de la barra.

## Criterios de aceptación

- [x] Solo se modifican archivos de la tabla (más `specs/` y `.workflow/`); sin archivos nuevos.
- [x] Rutas, autenticación y estados activos sin cambios (tests de Progreso activo en 3 rutas).
- [x] Menú justo bajo el logo, grupos con etiqueta, elementos de 44 px; cuenta abajo (CSS).
- [x] Con sesión, «Registrar resultado» abre «Un WOD»/«Un ejercicio» (mismo componente que Progreso).
- [x] La cuenta muestra el nombre y «Mi cuenta» (tests).
- [x] Hover/teclado naranja extendido a los elementos nuevos.
- [ ] 900, 1280 y 1920 px y alturas ≥ 640 px sin solaparse (manual).
- [x] `npm run lint`, `npm run test`, `npm run build` (test con los 2 fallos preexistentes de Legal/Privacy).

## Verificación manual

Con sesión y sin ella, a 900/1280/1920 px y ventana de 640 px de alto: alineación arriba, grupos, 44 px, cuenta abajo; abrir el menú «Registrar resultado» (teclado: foco, Escape, clic fuera) sin recortes; hover/Tab naranja con botón negro, activo en píldora negra y menús oscuros; Progreso con su «+ Registrar» como antes; móvil/tablet sin cambios.
