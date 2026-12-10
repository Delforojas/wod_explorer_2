# Tasks 275
- [x] T1 `.app-main`: fondo transparente, sin `max-width` ni `margin: 0 auto`.
- [x] T2 `.app-main-content`: `max-width: 1280px` y `margin-inline: auto`.
- [x] T3 Quitar el `max-width: none` redundante de `.app-main` en `≤599px`.
- [x] T4 Verificación automática en alcance (ver abajo).
- [ ] T5 Revisión visual a 1024, 1280, 1480 y 1920 px y en móvil 360–430 px (sin panel gris, bandas ni cortes; puntos de borde a borde; ratón del canvas alineado; páginas Inicio, Ejercicios, WODs, Mis WODs, Historial, Login y legales). Pendiente: requiere navegador.

## Verificación y Change Review (fases 7–9)
- `npm run lint`: exit 0. `npm run build`: exit 0. `git diff --check`: exit 0.
- `npm run test`: 210 pasan, 2 fallan: `LegalView.test.tsx` y `PrivacyView.test.tsx` (commit `8f3c85e`), preexistentes, ajenos y declarados por el usuario como fuera de alcance (issues aparte).
- Diff: solo `layout.css`. `AppLayout.tsx` y `PulsarGridBackground.tsx` intactos; ninguna otra regla `.app-main` en el repo; sin `#080808` en `layout.css`. Sin archivos nuevos fuera de `specs/` y `.workflow/`.
- Nota de comportamiento: el ancho máximo (1280 px) pasa del `main` (que lo medía con su padding) al contenido interior, tal como pide la Issue; en pantallas ≥1280 px el contenido puede quedar hasta el padding del `main` (32–64 px) más ancho que antes.
- Change Review Guard: PASS.
