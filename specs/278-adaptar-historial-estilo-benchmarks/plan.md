# Plan 278
1. `HistoryView.tsx`: helpers de presentación locales (agrupación por día, hora, iconos), hero con acciones, resumen calculado de `entries`, toolbar, timeline y vacío guiado. Se conservan clases y textos fijados por los tests.
2. `history.css`: bloque nuevo bajo `.history-page` (sobrescribe reglas previas por especificidad), reduced-motion.
3. `HistoryView.test.tsx`: helper envuelto en `MemoryRouter` (los `Link` lo requieren) y 5 tests nuevos; las aserciones existentes no cambian.
4. Verificación: lint, test, build, `git diff --check`, revisión de alcance.
Trazabilidad: Issue → spec → plan → tasks → verificación.
