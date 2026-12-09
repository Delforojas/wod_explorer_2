# Especificación: Issue #268

## Objetivo

Rediseñar la cabecera (`Navbar`) en negro, con el logo WOD·EXPLORER y las
acciones de cuenta nuevas, con y sin sesión, sin tocar lógica.

## Alcance (solo estos archivos de código)

`Navbar.tsx` (contenido de `NavLink.navbar-brand`), `AuthActions.tsx` (rama sin
sesión: «Crear cuenta»), `UserMenu.tsx` (solo presentación del disparador:
inicial), `navigation.css`, `layout.css` (solo si hiciera falta), y los tests
`AuthActions.test.tsx` y `NavigationPlacement.test.tsx`. Sin archivos de código
nuevos, sin dependencias, sin cambios en `useAuth`, `signOut`, rutas, API,
`DesktopNavigation`, `NavigationLinks`, `navigation.ts`, dock, Footer ni vistas.

## Comportamiento

- Móvil/tablet (<900 px): cabecera `sticky`, fondo `rgb(11 11 12 / 85%)` con
  `blur(12px)`, borde inferior `#1F1F23`, sin `#e64906`, por debajo del dock;
  `.navbar-header` ≥64 px, padding `12px 20px`.
- Logo: `WOD<span.navbar-brand-dot aria-hidden>·</span>EXPLORER`,
  `aria-label="WOD Explorer, inicio"`, `--font-display` 700, 16 px (18 px en
  escritorio), `#F5F5F4`, nowrap; punto naranja, turquesa al hover (180 ms).
- Sin sesión: «Iniciar sesión» gris (`#D4D4D8`, 15 px) + píldora naranja
  «Crear cuenta» (`/register`, `.auth-actions-register`, ≥44 px). ≤380 px solo
  la píldora. En `/login` la cabecera no muestra acciones (sin cambios).
- Con sesión: círculo de 44 px con la inicial (primera letra de `username` en
  mayúscula; sin `username`, el `UserIcon`). «Mi cuenta» visualmente oculta y
  flecha oculta en móvil; borde turquesa al hover o con el menú abierto. Panel
  de cristal oscuro (tokens del dock), radio 16 px, «Cerrar sesión» de 44 px.
- Escritorio (≥900 px): misma estructura de barra lateral negra; nuevo logo;
  sin sesión, enlace + píldora a todo el ancho; con sesión, círculo con inicial
  más «Mi cuenta» y flecha visibles.
- Accesibilidad: foco turquesa 2 px en logo, «Iniciar sesión», «Crear cuenta» y
  círculo; zonas ≥44 px; transiciones fuera con `prefers-reduced-motion`.

## Tests

`AuthActions.test.tsx`: «Crear cuenta» con `href="/register"` (visitante);
inicial «R» y sin «Crear cuenta» (sesión); caso sin `username` con icono y sin
inicial. `NavigationPlacement.test.tsx`: «Crear cuenta» y `navbar-brand-dot` en
el caso de invitados.

## Criterios de aceptación

Los de la Issue #268 (sin archivos nuevos, auth/rutas/API intactos, cabecera
negra sticky con blur, logo con punto, estados con/sin sesión sin desbordes a
360 px, `/login` sin acciones, escritorio con estructura intacta, accesibilidad
y reduced-motion, lint/test/build en verde).
