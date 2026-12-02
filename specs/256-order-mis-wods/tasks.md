# Tasks: Issue #256

- [x] T1. Añadir en `MyWodsList` el selector accesible y el listado derivado para orden habitual y Nombre (A-Z), sin mutar `wods`.
  - Dependencias: ninguna.
  - Comprobación: el selector inicia en orden habitual y los handlers existentes reciben los IDs originales.

- [x] T2. Ajustar estilos locales de Mis WODs solo si son necesarios para que el selector conserve la disposición y foco responsive existentes.
  - Dependencias: T1.
  - Comprobación: el control mantiene tamaño táctil, contraste y foco visible en los breakpoints existentes.

- [x] T3. Añadir pruebas de página para el orden inicial, Nombre (A-Z) sin distinción de mayúsculas/minúsculas y vuelta al orden habitual sin peticiones adicionales.
  - Dependencias: T1.
  - Comprobación: `MyWodsPage.test.tsx` pasa y conserva las pruebas de carga, error y vacío.

- [x] T4. Ejecutar lint, pruebas y build del frontend.
  - Dependencias: T1, T2, T3.
  - Comprobación: `npm run lint`, `npm run test` y `npm run build` finalizan correctamente desde `frontend/`.
