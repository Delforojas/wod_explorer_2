# Plan técnico: Issue #266

1. `navigation.ts`: ampliar `NavigationIconName` con `stopwatch` y `progress`;
   exportar `mobilePublicNavigation` (Inicio, Ejercicios `barbell`, WODs
   `stopwatch`) sin tocar `publicNavigation`.
2. `NavigationLinks.tsx`: añadir paths `stopwatch` y `progress`; exportar
   `NavigationIcon`; aceptar `children` (elementos `<li>` extra) dentro del
   `<ul>` para alojar el botón «Progreso» en la cápsula.
3. `MobileNavigation.tsx`: variante visitante con `useLocation()` (índice
   activo), estado del aviso (temporizador 4 s, pointerdown exterior, Escape),
   botón Progreso con candado y `NavLink` «Entrar» fuera de la lista.
   Mostrar/ocultar: `useHideOnScrollDirection(pinned)` (listener `scroll`
   pasivo + `requestAnimationFrame`, umbral 8 px): bajar oculta, subir
   muestra; `scrollY < 80`, estar al final de la página (`scrollY +
   innerHeight` cerca de `scrollHeight`) o `pinned` (el aviso de Progreso
   abierto) mantienen el dock siempre visible; con `prefers-reduced-motion`
   el hook no oculta nunca. El hook se llama también en la variante con
   sesión (`pinned` fijo en `false`); `:focus-within` en CSS cubre el foco en
   cualquiera de las dos variantes.
4. `tokens.css`: `--color-accent-teal`, `--color-mobile-dock-glass`,
   `--color-mobile-dock-border`, `--shadow-mobile-dock` en el bloque existente.
5. `mobile-dock.css`: reescritura (cápsula, píldora, «Entrar», aviso, oculto,
   reduced-motion, ajustes de ancho ≤380 px); conserva sticky de #262 y el
   breakpoint `< 900px`.
6. `layout.css`: `padding-bottom` del dock en `.app-main` (<900 px);
   `home.css`: quitar la compensación duplicada `80px`;
   `scroll-to-top.css`: `bottom` móvil acorde al dock.
7. `NavigationPlacement.test.tsx`: actualizar el test de visitantes (3 items +
   botón Progreso, «Entrar» fuera de la lista, sin rutas privadas) y añadir
   comprobaciones de la píldora, `aria-label` de Progreso y ausencia de la
   variante en el dock con sesión.

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; comprobar
que `git status` no añade archivos de código nuevos. Línea base: Legal y
Privacy ya fallan en esta rama (commit `8f3c85e`), ajenos a la Issue.
Validación visual a 320/375/390/430/768/899/900 px: manual.
