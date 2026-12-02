# Plan: Issue #256

## Enfoque técnico

`MyWodsList` ya recibe los WODs cargados y representa el único listado afectado. Se añadirá allí un estado local para la preferencia de ordenación, preservando la propiedad de los datos en `useMyWods` y evitando cambios de API.

El componente derivará el array visible en cada render: para la ordenación habitual se usará `wods`; para Nombre (A-Z) se creará una copia y se ordenará por `name` mediante comparación localizada en español con sensibilidad de base. Así, el array original conserva el orden recibido.

Se incorporará un `select` nativo con etiqueta visible y opción predeterminada para el orden habitual. Se reutilizarán las clases y variables CSS de Mis WODs para respetar la interfaz responsive existente y el foco accesible.

## Componentes afectados

- `frontend/src/views/my-wods/components/MyWodsList.tsx`: estado de ordenación, control etiquetado y listado derivado.
- `frontend/src/styles/my-wods.css`: estilos locales del control, si son necesarios para conservar la disposición responsive.
- `frontend/src/pages/MyWodsPage.test.tsx`: pruebas de comportamiento del control, orden alfabético y retorno al orden original.

## Estrategia de implementación

1. Añadir una preferencia local con valor inicial de orden habitual y derivar el listado visible sin mutar `wods`.
2. Integrar el selector de ordenación en la cabecera/listado de Mis WODs, sin mostrarlo durante los estados que no renderizan la lista.
3. Cubrir la interacción desde la página: comprobar orden inicial, orden A-Z sin distinguir capitalización y restauración del orden original sin una nueva llamada a la API.

## Verificación

- Ejecutar la prueba focalizada de `MyWodsPage`.
- Ejecutar `npm run lint`, `npm run test` y `npm run build` desde `frontend/`.
- Revisar que el control sea un `select` nativo asociado a su etiqueta y que la lista vacía, carga y error mantengan sus pruebas existentes.

## Dependencias y decisiones

- No hay dependencias externas ni cambios de contrato.
- La comparación localizada con sensibilidad de base satisface la ordenación ascendente sin distinción de mayúsculas/minúsculas.
- No existen decisiones funcionales o arquitectónicas pendientes.
