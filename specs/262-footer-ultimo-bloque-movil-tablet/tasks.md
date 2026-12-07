# Tareas: Issue #262

1. [x] Eliminar el margen externo del footer en <900 px y adaptar su altura y
   padding (área segura) para móvil y tablet.
   - Dependencias: ninguna.
   - Archivo: `frontend/src/styles/footer.css`.
   - Comprobación: no queda `margin-bottom` externo; ≥900 px sin cambios.

2. [x] Pasar el dock a `position: sticky` en flujo en <900 px, conservando
   aspecto, área segura y regla ≤380 px.
   - Dependencias: tarea 1.
   - Archivo: `frontend/src/styles/mobile-dock.css`.
   - Comprobación: el dock queda encima del footer al final del scroll.

3. [x] Ejecutar lint, test y build del frontend, `git diff --check` y verificar
   que el diff de código solo contiene `.css`.
   - Dependencias: tareas 1 y 2.

4. [ ] Verificación visual responsive (320–900 px).
   - Dependencias: tareas 1 y 2.
   - Comprobación: ver resultados en el informe; si no es ejecutable, queda
     como validación manual pendiente.

Nota: la tarea 4 permanece pendiente (validación manual en Safari iOS y
emulación responsive; no ejecutable desde este entorno).
