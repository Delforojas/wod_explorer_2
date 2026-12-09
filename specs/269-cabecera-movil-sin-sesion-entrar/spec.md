# Spec 269 — Cabecera móvil sin sesión en una fila con «Entrar» y «Crear cuenta»

## Objetivo
En móvil y tablet (`< 900px`), sin sesión: logo a la izquierda y, a la derecha, [Entrar] [Crear cuenta] en una sola fila, más pequeños y del mismo alto. Escritorio sin cambios.

## Alcance
`AuthActions.tsx`, `navigation.css`, `AuthActions.test.tsx`, `NavigationPlacement.test.tsx`. Sin archivos nuevos (salvo `specs/` y `.workflow/`), sin lógica de negocio, sin tocar barra lateral ≥900px, vista con sesión ni dock.

## Comportamiento esperado
- El enlace a `/login` mantiene siempre `aria-label="Iniciar sesión"`; contiene `auth-label-long` («Iniciar sesión», con `TextRoll` si `withTextRoll`) y `auth-label-short` («Entrar», `aria-hidden`).
- Orden del marcado: «Crear cuenta» y después «Iniciar sesión»; visualmente «Entrar» a la izquierda (order 1) y «Crear cuenta» a la derecha (order 2).
- `<900px`: etiqueta corta visible; botones 36px de alto, mín. 44px de ancho, 13px/600, gap 6px, sin wrap.
- `≥900px`: etiqueta larga visible, corta oculta.
- Se elimina la regla de `≤380px` que oculta «Crear cuenta».

## Criterios de aceptación
1. Ningún archivo nuevo fuera de `specs/` y `.workflow/`.
2. 360/393/430px: una sola fila, mismo alto, centrado, sin desbordes.
3. ≥900px sin cambios.
4. Vista con sesión y dock sin cambios.
5. `aria-label="Iniciar sesión"` mantenido.
6. `npm run lint`, `npm run test`, `npm run build` en `frontend/`.
