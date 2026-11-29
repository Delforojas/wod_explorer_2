# Plan Técnico

## Enfoque

`useMyWods` ya carga y mantiene la colección personal en `wods`. `MyWodsView` ya evita renderizar la lista durante la carga y ante errores. Se ubicará el contador derivado `wods.length` en el encabezado de `MyWodsList`, por lo que solo aparece en el estado de lista cargada y se actualiza con cada cambio de la colección.

## Componentes Afectados

- `frontend/src/views/my-wods/components/MyWodsList.tsx`: ubicar el contador en el encabezado de la lista.
- `frontend/src/styles/my-wods.css`: conservar el espaciado del contador dentro del encabezado en móvil.
- `frontend/src/views/my-wods/myWodsPresentation.test.tsx`: verificar los casos de tres WODs, lista vacía, carga y error.
- `frontend/src/pages/MyWodsPage.test.tsx`: verificar que el contador se actualiza tras eliminar un WOD.

## Estrategia De Implementación

1. Mantener el cálculo directo `wods.length` en la vista de lista, sin estado ni llamadas adicionales.
2. Renderizar el texto de total dentro de `wod-header` para asociarlo al encabezado existente y preservar su espaciado móvil.
3. Ampliar las pruebas para validar los estados exigidos y la actualización tras la mutación local ya implementada.

## Verificación

- Ejecutar las pruebas enfocadas de Mis WODs.
- Ejecutar `npm run lint`, `npm run test` y `npm run build` desde `frontend/`.
- Revisar el diff para confirmar que no se alteran contratos ni áreas fuera de alcance.
