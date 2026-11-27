# Spec - Issue #250

## Objetivo

Crear una guía breve para identificar la rama local activa y comprobar si tiene
una rama remota de seguimiento (upstream).

## Alcance

- Crear `docs/git-branch-tracking.md`.
- Explicar `git branch -vv`.
- Explicar `git rev-parse --abbrev-ref --symbolic-full-name @{upstream}`.
- Incluir un ejemplo de una rama con upstream y otro sin upstream.
- Aclarar que el segundo comando puede devolver un error cuando no existe
  seguimiento.
- Aclarar que ambos comandos solo consultan información y no configuran
  upstream ni publican cambios.

## Fuera de alcance

- Modificar código funcional, scripts de harness, agentes, `opencode.json`,
  dependencias o configuración.
- Configurar upstreams, publicar cambios, crear commits o modificar el workflow.
- Incluir `.workflow/issues/*.json` en los cambios de la Issue.

## Comportamiento esperado

La guía permite distinguir la rama local activa de su rama remota de
seguimiento. Explica cómo consultar ambas relaciones, cómo interpretar una rama
sin upstream y que las consultas no modifican el repositorio.

## Criterios de aceptación

- Existe `docs/git-branch-tracking.md` con explicaciones y ejemplos de los dos
  comandos.
- Se diferencia correctamente la rama local de la rama remota de seguimiento.
- Se explica cómo interpretar la ausencia de upstream.
- No se modifica código funcional, scripts de harness, agentes, `opencode.json`,
  dependencias ni configuración.
- `git diff --check` no detecta errores.
- No se incluyen archivos temporales `.workflow/issues/*.json` en los cambios de
  la Issue.

## Restricciones

- La documentación se redacta en español y mantiene el estilo conciso de las
  guías Git de `docs/`.
- No se introducen requisitos, dependencias ni comportamientos fuera de la
  Issue.
