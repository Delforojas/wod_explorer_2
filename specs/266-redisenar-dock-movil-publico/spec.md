# Especificación: Issue #266

## Objetivo

Modificar el dock móvil existente para la vista de visitante: cápsula de
cristal ligera, píldora turquesa deslizante, pestaña «Progreso» bloqueada con
aviso de registro, botón «Entrar» destacado fuera de la cápsula y ocultación
al hacer scroll. Sin crear archivos de código nuevos.

## Alcance

- Solo el dock de visitantes (`isAuthenticated === false`). El dock con sesión
  conserva sus pestañas (se rediseñan en #267) y hereda la cápsula visual.
- `DesktopNavigation`/`publicNavigation` no cambian; dock oculto desde 900 px.
- Archivos: `navigation.ts`, `NavigationLinks.tsx`, `MobileNavigation.tsx`,
  `mobile-dock.css`, `tokens.css`, `layout.css`, `scroll-to-top.css`,
  `NavigationPlacement.test.tsx` y, si procede, simplificación de los
  `padding-bottom` del dock duplicados en `home.css`.
- Fuera de alcance: pestañas con sesión (#267), escritorio, rutas, auth,
  backend, dependencias.

## Comportamiento esperado

- Cápsula: cristal `rgba(28,28,31,.72)` + `blur(16px)`, borde 1 px, radio 999,
  padding 6, sombra; sin fondo naranja. Pestañas 60×56, iconos 22, etiquetas
  11 px/600, inactivas `#A1A1AA`.
- Pestañas de visitante: Inicio (`home`), Ejercicios (`barbell`), WODs
  (`stopwatch`, nuevo) y Progreso (`progress` + candado, `<button>`).
- Píldora turquesa (`--color-accent-teal`) única y deslizante
  (`translateX(índice × 62px)`, 0,45 s), índice activo calculado con
  `useLocation()` y expuesto como `--dock-active-index`; oculta si no hay
  pestaña activa (p. ej. `/login`).
- «Progreso» no navega: abre un aviso `role="status"`/`aria-live="polite"`
  con «Tu progreso te espera.» y enlace «Crear cuenta →» a `/register`; se
  cierra a los 4 s, al tocar fuera y con Escape.
- «Entrar»: `NavLink` a `/login` fuera de `.mobile-nav-list`, círculo naranja
  de 64 px con icono `user`; `nav-link-active` en `/login`.
- **Ocultar al bajar y mostrar al subir** (revierte «mostrar al hacer scroll
  y ocultar en reposo», que queda descartada): al bajar más de 8 px se oculta;
  al subir más de 8 px se muestra. Siempre visible mientras `scrollY < 80`,
  **al final de la página**, mientras el dock tiene foco (`:focus-within`),
  mientras el aviso de Progreso está abierto o con `prefers-reduced-motion`.
- `:active` → `scale(.92)`; `:focus-visible` con anillo turquesa de 2 px.
- Accesibilidad: `<nav aria-label>`, `aria-current` vía `NavLink`, zonas
  táctiles ≥44 px, contraste AA.

## Decisiones de integración (documentadas)

1. **Posicionamiento**: el dock conserva `position: sticky` en el flujo
   introducido por #262 (el footer sigue siendo el último bloque). El estado
   oculto usa `translateY(calc(100% + 32px))` más `opacity: 0` y
   `visibility: hidden` (no `translate(-50%, …)`, que suponía `left: 50%`
   fixed) para que un dock oculto al final de la página no se superponga al
   footer. `:focus-within` lo mantiene visible por teclado.
2. **Cápsula**: el cristal se aplica a `.mobile-nav-list` (la cápsula) y no al
   `<nav>`, porque «Entrar» vive en el `<nav>` pero fuera de la cápsula.
3. **Hueco inferior**: `layout.css` añade el `padding-bottom` del dock a
   `.app-main` (<900 px) y se retira de `home.css` la compensación duplicada
   `80px` para no sumar dos huecos.
4. **Scroll-to-top**: `bottom` móvil sube a la nueva altura del dock.

## Criterios de aceptación

Los de la Issue #266: sin archivos nuevos de código; sin contenido tapado a
390 px; cristal sin barra naranja; píldora turquesa deslizante entre Inicio,
Ejercicios y WODs; «Progreso» con aviso cerrable sin navegar; «Entrar»
naranja fuera de la cápsula a `/login`; oculta al bajar/aparece al subir (salvo
movimiento reducido); sin dock desde 900 px; lint, test y build en verde.
