# Plan 275
1. `layout.css`: quitar fondo/ancho máximo/centrado de `.app-main`; pasar `max-width: 1280px` y `margin-inline: auto` a `.app-main-content`; retirar el `max-width: none` redundante del bloque ≤599 px.
2. Comprobar que no quedan otras reglas `.app-main` en el repo ni `#080808` como fondo de `main`.
3. Verificación: lint, test, build, `git diff --check`; revisión de alcance.
Trazabilidad: Issue → spec → plan → tasks → verificación.
