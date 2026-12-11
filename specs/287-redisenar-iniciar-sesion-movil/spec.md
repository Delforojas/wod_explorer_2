# Spec 287 - Rediseñar Iniciar sesión para móvil

## Objetivo

Una pantalla de acceso (`/login`) que cabe entera en el móvil (390 × 844, sin scroll), sin dock, con una acción clara y el estilo de Explorar WODs, Ejercicios, Mis WODs y Progreso. Diseño aprobado: artboard «Iniciar sesión – móvil (sin dock)» (`LoginMobile.dc.html`).

## Alcance

- `LoginView.tsx`: marcado nuevo (mismas props y callbacks) y un `useState` local de presentación para mostrar u ocultar la contraseña.
- `login.css`: estilos nuevos de Iniciar sesión (pantalla a todo el ancho en móvil, tarjeta de ~440 px desde 600 px).
- `MobileNavigation.tsx`: devuelve `null` en `/login` y `/register`.
- `AppLayout.tsx` + `layout.css`: clase `app-layout--no-dock` en esas rutas para quitar el hueco de 92 px del dock, conservando `env(safe-area-inset-bottom)`.
- Tests: `LoginView.test.tsx` y `NavigationPlacement.test.tsx`.

## Fuera de alcance

- `LoginPage.tsx`, `LoginView.Types.ts`, login con usuario y contraseña, OAuth de Google, redirección, errores y estados `isSubmitting`/`isSuccess`.
- Rediseño de Registro: en el alcance original solo se le ocultaba el dock; la ampliación de esta misma Issue (ver sección «Ampliación» más abajo) añade su rediseño con el estilo de Login.
- Archivos nuevos (salvo este SDD), backend y API.

## Decisión de diseño

`RegisterView` comparte las clases `login-*` (`.login-page`, `.login-card`, `.login-logo`, `.login-field`, `.login-submit`, `.login-register`, `.auth-error`…). Para no cambiar Registro, las reglas base se conservan y todo lo nuevo de Iniciar sesión cuelga del modificador `.login-page--access` al final de `login.css`. Solo se eliminan las reglas de `.login-password-recovery`, que únicamente usaba `LoginView`. `.login-logo` se mantiene porque Registro lo sigue usando.

## Comportamiento esperado

- Sin tarjeta ni círculo «WE» en móvil; `padding: 28px 20px 32px` y resplandor naranja suave arriba.
- Antetítulo «Bienvenido de nuevo» (turquesa), `<h1>` «Vuelve a <span>entrenar.</span>» y subtítulo gris.
- «Continuar con Google» primero (botón blanco, 52 px), separador «o con tu usuario», campos «Usuario»/«Contraseña» de 52 px con icono y texto de 16 px, foco turquesa.
- Botón 44 × 44 px para mostrar/ocultar contraseña (`aria-label` «Mostrar contraseña»/«Ocultar contraseña», `aria-pressed`).
- «¿La olvidaste? Pronto» como texto a la derecha de la etiqueta «Contraseña».
- Errores (`role="alert"`) y éxito (`role="status"`) sobre el botón principal naranja de 52 px.
- «¿Aún no tienes cuenta? Regístrate gratis» anclado abajo (`margin-top: auto`); sección con `min-height: calc(100svh - 65px - env(safe-area-inset-top))`.
- Desde 600 px: tarjeta centrada (máx. 440 px, fondo `#141416`, borde `#232327`, radio 24 px).
- En `/login` y `/register` no se pinta el dock; en el resto de rutas sí.
- `prefers-reduced-motion` respetado.

## Criterios de aceptación

- [x] No se ha creado ningún archivo de código; solo se modifican los de la tabla de la Issue (más `specs/` y `.workflow/`).
- [x] Sin cambios en `LoginPage.tsx`, tipos, API ni flujo de Google/redirección.
- [ ] En móvil la pantalla cabe entera (390 × 844) sin scroll y sin dock (manual).
- [x] El botón de mostrar/ocultar contraseña existe con `aria-label` y `aria-pressed` (la alternancia `type` es estado local; comprobación interactiva manual).
- [x] En `/register` tampoco aparece el dock; en el resto de rutas sí (tests).
- [ ] En escritorio se ve la tarjeta centrada (manual).
- [ ] Bien a 360, 390 y 430 px, tablet y escritorio; sin zoom en iOS (manual).
- [x] `npm run lint`, `npm run test` y `npm run build` pasan (test con los 2 fallos preexistentes de Legal/Privacy).

## Verificación manual pendiente

360/390/430 px sin scroll hasta el enlace de registro, tablet, escritorio ≥ 900 px con barra lateral, iPhone sin zoom al enfocar, contraste del texto `#71717A` (solo placeholder). La verificación de Registro con el mismo diseño queda en la sección «Ampliación» de más abajo, ya que deja de estar fuera de alcance.

## Ampliación: Crear cuenta con el estilo de Login, cabecera limpia en acceso y registro

### Alcance de la ampliación

- `Navbar.tsx`: `AuthActions` (desktop) se oculta también en `/register`, no solo en `/login`. En ambas rutas, un visitante solo ve el logo (sigue enlazando a `/`).
- `DesktopNavigation.tsx`: revisado. No pinta ningún botón «Crear cuenta»; solo enlaces «Mis WODs»/«Progreso» bloqueados hacia `/register` en la barra lateral de invitado, que no cambian. No hay duplicado que ocultar.
- `RegisterView.tsx`: mismo diseño que Login (sin tarjeta ni «WE» en móvil, encabezado «Empieza gratis» / «Crea tu *cuenta.*», campos de 52 px con icono —persona, sobre, candado—, botón de mostrar/ocultar contraseña, botón principal naranja «Crear cuenta gratis»/«Creando cuenta...», enlace final «¿Ya tienes cuenta? Iniciar sesión»). Sin registro con Google.
- `login.css`: los estilos nuevos de Login se reutilizan vía `.login-page--access`, aplicada también a Registro. `.login-page--register` solo ajusta el espaciado del formulario (tres campos + ayuda de la contraseña, más contenido que Login). Nueva clase genérica `.login-password-help` para el texto «Mínimo 8 caracteres» bajo el campo, enlazado con `aria-describedby`.
- Los enlaces alternativos («Regístrate gratis» en Login, «Iniciar sesión» en Registro) pasan a naranja, sin subrayado, con hover `#FFA05C` y foco turquesa.
- Iconos: `UserIcon`, `LockIcon`, `EyeIcon` (ya creados en `LoginView.tsx` para esta Issue) se exportan y se reutilizan en `RegisterView.tsx`; se añade `EmailIcon` en el mismo archivo. No se crean archivos nuevos: los iconos siguen viviendo en `LoginView.tsx`, que ya estaba en el alcance de la Issue.

### Decisión de diseño (ampliación)

`RegisterView` no se puso bajo un modificador propio con todas sus reglas, sino que reutiliza `.login-page--access` (pensada para pantallas de acceso en general) y solo añade `.login-page--register` para lo específico: el espaciado del formulario con tres campos. Así no se duplica CSS entre Login y Registro.

### Fuera de alcance (ampliación)

- `RegisterPage.tsx`, `RegisterView.Types.ts`, validaciones, API, redirecciones, `isSubmitting`/`isSuccess`/`error`.
- Registro con Google.
- Cambiar los enlaces «Mis WODs»/«Progreso» bloqueados de la barra lateral de invitado.

### Criterios de aceptación (ampliación)

- [x] Sin archivos nuevos.
- [x] Sin cambios en `RegisterPage.tsx`, tipos, validaciones ni API.
- [x] `id`, `name`, `autoComplete`, `required`, `disabled`, `minLength`/`maxLength`, `role="alert"` y `role="status"` se mantienen en Registro.
- [x] En `/login` y `/register`, la cabecera de escritorio solo muestra el logo para un visitante (tests).
- [x] No hay botón «Crear cuenta» duplicado en la barra lateral de escritorio en `/register` (verificado por lectura de código; `DesktopNavigation` no lo pinta).
- [x] Los enlaces alternativos son naranjas, sin subrayado, con hover más claro y foco turquesa (CSS compilado verificado).
- [ ] Registro cabe en 390 × 844 sin scroll y sin dock, con el estilo de Login (manual; estimado por cálculo de alturas, ver «Verificación manual»).
- [x] El botón de mostrar/ocultar contraseña de Registro tiene `aria-label`/`aria-pressed` (verificado por lectura; interacción manual).
- [x] `npm run lint`, `npm run test` y `npm run build` pasan (test con los 2 fallos preexistentes de Legal/Privacy).

### Tests (ampliación)

- No existe `RegisterView.test.tsx` y no se ha creado. La Issue #287 original no dejó tests estáticos para `RegisterView`; esta ampliación tampoco los añade, tal y como permite la Issue. La verificación de `RegisterView` queda en la lista manual de abajo.
- `NavigationPlacement.test.tsx`: tests nuevos que comprueban que `Navbar` oculta «Crear cuenta»/«Iniciar sesión» en `/login` y `/register` para un visitante, que los mantiene en el resto de rutas, y que la barra lateral de escritorio no muestra «Crear cuenta» en `/register`.

### Verificación manual (ampliación, a realizar por el usuario)

- `/register` en 360, 390 y 430 px: cabe sin scroll hasta el enlace «Iniciar sesión», sin tarjeta ni «WE», sin dock.
- `/register` en escritorio: tarjeta centrada igual que Login, con la barra lateral visible y sin «Crear cuenta» duplicado.
- `/login` y `/register`: la cabecera solo muestra el logo para un visitante; con sesión iniciada no aplica (ambas rutas redirigen).
- El botón de mostrar/ocultar contraseña de Registro alterna el campo correctamente al pulsarlo.
- Contraste de «Mínimo 8 caracteres» (`#a1a1aa` sobre `#141416`/negro) y de los enlaces naranja sobre sus fondos.
