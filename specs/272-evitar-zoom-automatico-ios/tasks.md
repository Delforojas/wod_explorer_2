# Tasks 272
- [x] T1 Auditoría de reglas de campos < 16 px y de sus overrides móviles.
- [x] T2 `login.css`: `.login-field input` a 16 px (sin otra regla que lo baje; el `@media` móvil no toca el campo).
- [x] T3 `forms.css`: `font-size: max(16px, 1rem)` global + 16 px en `≤899px` para el grupo de campos de 15 px.
- [x] T4 `history.css` y `my-exercise-results.css`: 16 px en `≤899px`.
- [x] T5 Verificación: lint / test / build.
- [ ] T6 Verificación manual en iPhone (Safari): sin zoom en campos, Home a escala 1 tras login. Pendiente, requiere dispositivo.

Dependencias: T2–T4 independientes; T5 tras T2–T4.

## Verificación y Change Review (fases 7–9)
- `npm run lint`: exit 0. `npm run build`: exit 0. `git diff --check`: exit 0.
- `npm run test`: 206 pasan, 2 fallan: `LegalView.test.tsx` y `PrivacyView.test.tsx` (commit `8f3c85e`). Preexistentes, ajenos a esta Issue (solo CSS) y ya declarados por el usuario como fuera de alcance, a tratar en issues aparte (confirmado en #270).
- Diffs revisados: solo `forms.css`, `history.css`, `login.css`, `my-exercise-results.css`; sin archivos nuevos fuera de `specs/` y `.workflow/`; `index.html`, lógica, dock y Home sin tocar.
- T5 completada en alcance. T6 (iPhone real) pendiente.
- Change Review Guard: PASS.
