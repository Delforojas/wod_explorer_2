# Especificación: Issue #264 (revisión «humanizar la landing pública»)

Esta revisión sustituye el enfoque de copy y maquetación de la primera
ejecución (preservada en `stash@{0}`, no reutilizada).

## Objetivo

Rediseñar solo la portada de visitantes no autenticados (`home-guest-page`)
como una landing clara y humana basada en «No entrenes de memoria»: guardar
resultados, recordar marcas, ver el progreso y crear WODs personales. Menos
altura y menos elementos, sin mensajes repetidos.

## Alcance

- `frontend/src/views/home/` (portada pública; extracción a
  `GuestLandingView.tsx`, `HomeView` como selector).
- `frontend/src/styles/home.css` (solo estilos de la portada pública).
- `frontend/src/views/home/homePresentation.test.tsx`.
- Fuera de alcance: dashboard autenticado, backend, API, auth, login/registro,
  navegación global, dock, navbar, footer, dependencias, analítica.

## Estructura requerida (orden)

1. **Hero**: titular «No entrenes de **memoria**.» (palabra en naranja),
   subtítulo con el copy sugerido, CTA principal «Crear cuenta gratis» →
   `/register`, CTA secundario discreto «Ver WODs» → `/wods` con un único
   apoyo «Puedes explorar sin registrarte». Se elimina `home-guest-mark`.
2. **Beneficios**: sección editorial «Para los que quieren saber si están
   mejorando» con tres beneficios distintos en lista vertical (icono + título
   + una frase): «Que no se te escape ninguna marca», «Descubre cuánto has
   mejorado», «Entrena también a tu manera». Desaparece «Con tu cuenta gratis
   puedes».
3. **Descubrimiento**: intro única «¿Buscas tu próximo WOD?», categorías
   Crosstraining y Hybrid, WODs destacados (carga/error/vacío) y acceso a
   Ejercicios, con los enlaces actuales.
4. **Cierre**: único segundo CTA de registro con frase «Tu próximo resultado
   merece quedar guardado» y enlace a `/login`.

## Restricciones de contenido

Sin estadísticas, testimonios, capturas ni funciones inexistentes; sin
clichés ni eslóganes en mayúsculas repetidos; el mensaje de exploración libre
aparece una sola vez. Solo dos ubicaciones de CTA de registro destacado: hero y
cierre.

## Criterios de aceptación

Los de la Issue #264 (revisión): hero «No entrenes de memoria» con explicación;
CTA primario a `/register` y secundario a `/wods`; sin mensaje de navegación
libre repetido; panel `WE` ausente en la landing pública y sin afectar a la
autenticada; encabezado genérico eliminado y tres beneficios reales; beneficios
legibles en móvil sin cuadrículas minúsculas ni solape con el dock; categorías,
ejercicios y WODs destacados accesibles con sus estados; solo dos CTA de
registro; Home autenticada intacta; accesibilidad y responsive; pruebas
frontend de ambas variantes, CTA, beneficios y estados.
