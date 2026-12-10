# Plan 272
1. Auditar reglas CSS con `font-size` < 16 px en `input/select/textarea` y comprobar su override móvil.
2. `login.css`: 16 px. `forms.css`: tamaño global + bloque `≤899px` para el grupo de campos de 15 px. `history.css` y `my-exercise-results.css`: bloque `≤899px` a 16 px.
3. No tocar `index.html` ni lógica.
4. Verificación: lint, test, build, `git diff --check`; revisión de alcance.
Trazabilidad: Issue → spec → plan → tasks → verificación.
