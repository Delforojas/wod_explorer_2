# Plan 287

## Enfoque técnico

1. `LoginView.tsx`: nuevo marcado (Google → separador → formulario → registro), iconos SVG inline con `aria-hidden`, `useState` para `isPasswordVisible`, `login-page--access` en la raíz. Props, callbacks, `id`/`name`/`autoComplete`/`required`/`disabled`, roles y `aria-busy` intactos.
2. `login.css`: conservar las reglas base (las usa Registro) y añadir al final el bloque `.login-page--access` con mayor especificidad que las reglas base y que `resources.css`/`preferences.css`.
3. `MobileNavigation.tsx`: `useLocation` en el componente exportado y `return null` en `/login` y `/register`.
4. `AppLayout.tsx`: `useLocation` y clase `app-layout--no-dock` en las mismas rutas; `layout.css` quita el hueco de 92 px dejando `env(safe-area-inset-bottom)`.
5. Tests: `LoginView.test.tsx` (nuevo contenido) y `NavigationPlacement.test.tsx` (dock ausente en `/login` y `/register`, presente en el resto).

## Componentes afectados

- `frontend/src/views/login/LoginView.tsx`, `frontend/src/styles/login.css`
- `frontend/src/components/layout/MobileNavigation.tsx`, `AppLayout.tsx`, `frontend/src/styles/layout.css`
- `frontend/src/views/login/LoginView.test.tsx`, `frontend/src/components/layout/NavigationPlacement.test.tsx`

## Dependencias

#284/#285 (cabecera y safe areas), #272 (16 px en campos), #286 (dock).

## Verificación

`npm run lint`, `npm run test`, `npm run build` en `frontend/`; `git diff --check`; revisión del CSS compilado; manual en dispositivo (ver `spec.md`).

## Trazabilidad

Issue #287 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.

## Ampliación: Registro con el estilo de Login y cabecera limpia

### Enfoque técnico

1. `Navbar.tsx`: lista `NO_AUTH_ACTIONS_PATHS = ["/login", "/register"]`; se oculta `AuthActions` cuando `!isAuthenticated` y la ruta está en esa lista.
2. `DesktopNavigation.tsx`: solo lectura, sin cambios; no pinta un botón «Crear cuenta», así que no hay nada que ocultar en `/register`.
3. `LoginView.tsx`: se exportan `UserIcon`, `LockIcon`, `EyeIcon` (ya existentes) y se añade `EmailIcon`, para que `RegisterView` los reutilice sin duplicar SVG ni crear un archivo de iconos nuevo.
4. `RegisterView.tsx`: mismo patrón de marcado que `LoginView` (sin Google ni separador), con un tercer campo (correo) y el texto de ayuda de la contraseña. Añade `login-page--access login-page--register` a la sección raíz.
5. `login.css`: los enlaces alternativos (`.login-page--access .login-register a`) pasan a naranja sin subrayado con hover `#FFA05C`; se añade `.login-password-help` (genérica) y `.login-page--register .login-form` (ajuste de espaciado).
6. Tests: `NavigationPlacement.test.tsx` cubre el nuevo comportamiento de `Navbar`. No se crea `RegisterView.test.tsx` (fuera del alcance definido por la Issue).

### Componentes afectados (ampliación)

- `frontend/src/components/layout/Navbar.tsx`
- `frontend/src/views/register/RegisterView.tsx`
- `frontend/src/views/login/LoginView.tsx` (exports de iconos)
- `frontend/src/styles/login.css`
- `frontend/src/components/layout/NavigationPlacement.test.tsx`

### Verificación (ampliación)

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; inspección del CSS compilado (`.login-page--register`, enlace naranja sin subrayado); manual en dispositivo (ver `spec.md`).
