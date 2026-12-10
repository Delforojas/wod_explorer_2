# Spec 272 — Evitar el zoom automático de iOS que descuadra la Home tras el login

## Objetivo
Que tras iniciar sesión o registrarse en un iPhone la Home se vea a escala 1: ningún campo de formulario debe tener menos de 16 px en móvil, para que Safari iOS no amplíe la página al enfocarlo.

## Alcance (solo CSS existentes)
`login.css`, `forms.css`, y los CSS de campos que fijaban `font-size` < 16 px en `input/select/textarea` sin override móvil (`history.css`, `my-exercise-results.css`). Sin lógica, sin dock ni Home, sin archivos nuevos. **No se toca el `viewport`** de `index.html` (el usuario conserva el zoom).

## Comportamiento esperado
- `.login-field input`: 16 px (login y registro).
- `input, select, textarea` global: `font-size: max(16px, 1rem)`.
- Reglas con 14–15 px sin override móvil: 16 px en `@media (max-width: 899px)`; escritorio sin cambios.
- Reglas que ya subían a 16 px en `≤480px` (amrap, emom, ejercicio, selector de ejercicios, buscador de catálogo, for-time, wod-*) se mantienen.

## Criterios de aceptación
Los de la Issue #272. Automáticos: `npm run lint && npm run test && npm run build`. Manuales (iPhone real): sin zoom en `/login`, Home a escala 1, formularios y buscadores sin zoom, zoom de usuario intacto.
