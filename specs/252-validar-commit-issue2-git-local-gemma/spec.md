# Spec - Issue #252

## Objetivo

Preparar el cambio documental mínimo para una prueba controlada de
`/commit-issue2`: explicar cómo consultar la rama local activa con
`git branch --show-current` y cómo interpretar una salida vacía.

## Alcance

- Crear `docs/git-branch-current.md`.
- Explicar qué imprime `git branch --show-current` cuando `HEAD` está asociado
  a una rama local.
- Explicar que una salida vacía indica un `HEAD` desacoplado.
- Incluir un ejemplo ilustrativo de ambos resultados.
- Crear el SDD de la Issue en este directorio.

## Fuera de alcance

- Modificar frontend, backend, scripts Python, agentes, comandos de OpenCode o
  configuración.
- Ejecutar `/commit-issue2`, preparar staging, crear commits, hacer push, merge
  o cerrar la Issue durante estas fases de desarrollo.
- Incluir `.workflow/issues/252.json` en los cambios de la Issue.

## Comportamiento esperado

La guía permite ejecutar una consulta de solo lectura para conocer la rama
local activa. También aclara que no mostrar un nombre de rama no es un error:
significa que `HEAD` apunta directamente a un commit y no a una rama local.

## Criterios de aceptación

- Existe `docs/git-branch-current.md` con explicación y ejemplo correctos.
- Ningún archivo de aplicación, script Python o agente ha sido alterado por la
  tarea.
- La prueba posterior invoca `/commit-issue2`, no `/commit-issue`.
- La prueba posterior deja evidencia de que los controles iniciales avanzan sin
  bucle o un diagnóstico reproducible de dónde se detiene.
- El staging y el commit de la prueba posterior requieren autorización humana y
  solo afectan archivos aprobados.
- El JSON temporal de la Issue no se incluye en el commit posterior.
- La prueba posterior informa `COMMIT_CREATED`, `BLOCKED` o `CANCELLED` según
  lo realmente ejecutado.
- La prueba posterior no realiza push, merge ni cierre automático.

## Restricciones

- La documentación se redacta en español y conserva el estilo conciso de las
  guías Git existentes.
- Las verificaciones de `/commit-issue2` que requieren staging o commit se
  ejecutan después de este flujo, con autorización humana explícita, y no se
  presentan como realizadas aquí.
- No se añaden dependencias, automatizaciones ni requisitos no respaldados por
  la Issue.
