# Tareas: Issue #264 (revisión)

1. [x] Extraer la portada pública a `GuestLandingView.tsx`; `HomeView` delega
   (dashboard sin cambios).
   - Dependencias: ninguna.
2. [x] Reescribir hero «No entrenes de memoria», CTA «Crear cuenta gratis» →
   `/register`, «Ver WODs» → `/wods`, nota única; eliminar `home-guest-mark`.
   - Dependencias: tarea 1.
3. [x] Añadir beneficios (tres, lista vertical) antes del catálogo; intro
   única «¿Buscas tu próximo WOD?»; cierre con único segundo CTA de registro.
   - Dependencias: tarea 2.
4. [x] Actualizar `home.css` (beneficios, hero compacto móvil, retirar reglas
   de `home-guest-mark` y CTA intermedio).
   - Dependencias: tarea 3.
5. [x] Actualizar pruebas de `homePresentation.test.tsx`.
   - Dependencias: tarea 3.
6. [ ] Ejecutar lint, test, build y `git diff --check`; distinguir fallos
   preexistentes de Legal/Privacy.
   - Dependencias: tareas 1–5.
7. [ ] Validación visual manual (375–390 px, tablet, escritorio, con y sin
   sesión).
   - Dependencias: tareas 1–4. No ejecutable sin navegador.

## Estado de verificación (tarea 6: INCOMPLETA)

- `npm run lint`: exit 0. `npm run build`: exit 0. `git diff --check`: exit 0.
- `npm run test`: 199 pasan, 2 fallan. Ambos son preexistentes y ajenos a la
  Issue (fallan igual en esta rama con el árbol limpio, línea base previa a los
  cambios): `LegalView.test.tsx` y `PrivacyView.test.tsx` esperan «borrador
  informativo», texto que eliminó el commit `8f3c85e` («privacidad»).
- Repair Guard: BLOCK (corregirlo exige tocar contenido legal o relajar
  tests, fuera de alcance). Tarea 6 pendiente; tarea 7 pendiente (sin
  navegador). No se avanza a la fase 9.
