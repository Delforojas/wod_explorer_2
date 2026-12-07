# Especificación: Issue #262

## Objetivo

En móvil y tablet (<900 px) el footer debe ser el último bloque visual de la
página: tras todo el contenido, sin franja vacía por debajo y sin que el dock
de navegación quede visualmente por debajo ni encima de sus enlaces.

## Alcance

- Solo hojas CSS existentes: `footer.css`, `layout.css` (si hiciera falta) y
  `mobile-dock.css` (imprescindible para la convivencia con el footer).
- Sin cambios en `.tsx`, `.ts`, `.js`, HTML, rutas, componentes, hooks,
  configuración ni dependencias. Sin reordenar el DOM ni usar JavaScript.
- Escritorio (≥900 px) sin cambios.

## Comportamiento esperado

- El margen externo inferior del footer (`80px + safe-area`) desaparece.
- Con contenido corto el footer queda al pie del viewport; con contenido largo
  aparece después del contenido.
- El footer no usa `position: fixed` ni se superpone.
- El dock deja de ser `fixed` en <900 px: pasa a `position: sticky` al fondo
  del viewport dentro del flujo (antes del footer en el DOM). Mientras hay
  contenido por recorrer flota al pie del viewport como hasta ahora; al llegar
  al final queda en su posición de flujo, encima del footer, de modo que el
  footer es lo último y ningún enlace queda tapado.
- El footer respeta `env(safe-area-inset-bottom)` con padding interno y su
  altura es automática (mínimo 124 px) en <900 px para evitar recortes en
  tablet.
- Se conservan estética, marquee, foco accesible y navegación.

## Criterios de aceptación

1. ≤599 px: el footer es el último bloque; sin franja vacía bajo él.
2. 600–899 px: ídem, sin recortes por alturas fijas ni solapamientos.
3. Contenido corto: footer al pie; contenido largo: tras el contenido sin
   tapar tarjetas, botones ni formularios.
4. El dock sigue accesible y no queda bajo ni oculta el footer al final.
5. Áreas seguras de iPhone respetadas; sin scroll horizontal.
6. Enlaces del footer, botón de cookies y accesos del dock visibles y pulsables.
7. Vistas públicas y autenticadas (4 o 6 enlaces de dock) correctas.
8. ≥900 px sin regresiones.
9. El diff final solo contiene `.css` (más el SDD en `specs/`).

## Restricciones

Decisión documentada: el dock deja de ser `fixed` en <900 px (permitido por la
Issue, punto 3 del trabajo solicitado) mediante CSS responsive únicamente.
