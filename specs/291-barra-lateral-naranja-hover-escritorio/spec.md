# Spec 291 - Barra lateral de escritorio naranja al pasar el ratón

## Objetivo

En escritorio (≥ 900 px, con ratón), al pasar el ratón por la barra lateral (`.site-navbar`) toda la barra pasa a naranja (`--color-orange-500`) y el título, los textos y los iconos a negro `#0B0B0C`; al salir vuelve a su estado actual con una transición suave.

## Alcance

Solo `frontend/src/styles/navigation.css` (sin componentes ni marcado). Las reglas viven en el bloque ya existente `@media (min-width: 900px) and (hover: hover) and (pointer: fine)`; la transición, en `@media (min-width: 900px) and (prefers-reduced-motion: no-preference)`. Móvil, tablet y táctil no cambian.

## Estado hover (`.site-navbar:is(:hover, :has(:focus-visible))`)

| Elemento | Resultado |
|---|---|
| Barra / borde derecho | naranja / `rgb(0 0 0 / 25%)` |
| `.navbar-brand`, `.navbar-brand-dot` (también con hover del título) | `#0B0B0C` |
| `.nav-link` (texto e icono) | `#0B0B0C` |
| `.nav-link:hover` | fondo `rgb(0 0 0 / 10%)`, borde transparente, texto negro |
| `.nav-link-active` (y su hover) | píldora `#0B0B0C` con texto e icono naranjas |
| `.desktop-nav-divider`, borde superior de `.desktop-auth-actions` | `rgb(0 0 0 / 25%)` |
| `.nav-link-locked`, `.nav-icon`, `.nav-lock-icon` | negro al 70 % (negro pleno bajo el puntero) |
| `.user-menu-trigger` (texto y chevron) | negro; avatar `#0B0B0C` con letra naranja |
| «Crear cuenta» (`.auth-actions-register`) | fondo `#0B0B0C`, texto naranja |
| «Iniciar sesión» | contorno y texto negros |
| `:focus-visible` de enlaces, marca, cuenta y botones | `outline: 2px solid #0B0B0C` |

`.user-menu-panel` y `.user-menu-logout` no se tocan: conservan su estilo oscuro.

## Decisiones

- **Teclado:** se usa `:has(:focus-visible)` en lugar de `:focus-within`. Con `:focus-within`, tras pulsar un enlace con el ratón el enlace conserva el foco y la barra se quedaría naranja al sacar el puntero. `:has(:focus-visible)` solo se activa con Tab (mismo efecto que el ratón). Los navegadores sin `:has` ignoran ese argumento de `:is()` y mantienen el hover.
- **Transición:** 200 ms `ease` en `background-color`, `color`, `border-color` y `fill` (más `transform`/`box-shadow` donde ya existían) sobre la barra y sus hijos. Con `prefers-reduced-motion: reduce` no se declara y el cambio es inmediato.
- **SVG:** todos usan `currentColor`; no hay colores fijos que ajustar.
- **Especificidad:** los selectores `.site-navbar:is(...) .x` superan a las reglas existentes del escritorio y del hover de cada elemento.

## Criterios de aceptación

- [x] Solo se modifica `navigation.css` (más `specs/` y `.workflow/`); sin archivos nuevos.
- [x] Sin cambios en componentes ni lógica.
- [x] Reglas de hover dentro del bloque de escritorio con ratón; móvil/tablet/táctil intactos.
- [x] `.user-menu-panel` sin tocar; `prefers-reduced-motion` respetado.
- [x] `npm run lint`, `npm run test`, `npm run build` (test con los 2 fallos preexistentes de Legal/Privacy).
- [ ] Comportamiento visual (manual).

## Verificación manual

- Escritorio con sesión: barra naranja al pasar el ratón; título, textos e iconos negros; «Inicio» como píldora negra con texto naranja; «Mi cuenta» con avatar negro y letra naranja; el menú se abre oscuro.
- Escritorio sin sesión: «Crear cuenta», «Iniciar sesión» y enlaces bloqueados legibles.
- Al salir, vuelve a negro con transición suave; con movimiento reducido, sin transición.
- < 900 px y táctil: sin cambios.
- Tab: mismo efecto y foco negro visible; tras pulsar un enlace con el ratón y sacar el puntero, la barra vuelve a negro.
