# Tasks 287

- [x] T1. Rehacer el marcado de `LoginView.tsx` con el diseño aprobado y el estado local de mostrar contraseña. Depende de: ninguna.
- [x] T2. Añadir los estilos de Iniciar sesión bajo `.login-page--access` sin alterar Registro. Depende de: T1.
- [x] T3. `MobileNavigation` devuelve `null` en `/login` y `/register`. Depende de: ninguna.
- [x] T4. `AppLayout` añade `app-layout--no-dock` y `layout.css` quita el hueco del dock conservando la safe area. Depende de: T3.
- [x] T5. Actualizar `LoginView.test.tsx` y `NavigationPlacement.test.tsx`. Depende de: T1, T3.
- [x] T6. Ejecutar lint, test, build y `git diff --check`. Depende de: T1-T5.
- [ ] T7. Validación manual de Login en móvil (360/390/430), tablet y escritorio, e iPhone sin zoom. Depende de: T6. Pendiente de dispositivo/navegador. (Registro ya no queda "sin cambios": ver T14, la ampliación lo rediseña también.)

## Ampliación: Registro con el estilo de Login

- [x] T8. Ocultar `AuthActions` en `/register` en `Navbar.tsx` (además de `/login`). Depende de: ninguna.
- [x] T9. Revisar `DesktopNavigation.tsx`: confirmar que no pinta un botón «Crear cuenta» duplicable en `/register`. Depende de: ninguna.
- [x] T10. Exportar `UserIcon`/`LockIcon`/`EyeIcon` y añadir `EmailIcon` en `LoginView.tsx`; reescribir `RegisterView.tsx` con el diseño de Login (sin Google), ayuda de la contraseña y enlace final naranja. Depende de: T9.
- [x] T11. Añadir en `login.css` el estilo naranja sin subrayado de los enlaces alternativos, `.login-password-help` y `.login-page--register`. Depende de: T10.
- [x] T12. Añadir en `NavigationPlacement.test.tsx` los tests de cabecera limpia en `/login` y `/register`. Depende de: T8.
- [x] T13. Ejecutar lint, test, build, `git diff --check` e inspeccionar el CSS compilado. Depende de: T8-T12.
- [ ] T14. Validar manualmente `/register` en 360/390/430, tablet y escritorio, y que el botón de mostrar/ocultar contraseña funciona. Depende de: T13. Pendiente de dispositivo.
