# Plan - Issue #250

## Enfoque

Crear una guía independiente en `docs/` con una sección para inspeccionar la
rama local y su upstream mediante `git branch -vv`, y otra para consultar el
upstream de la rama actual mediante `git rev-parse`. Los ejemplos mostrarán los
dos resultados posibles del seguimiento remoto sin ejecutar ni recomendar
comandos que lo configuren.

## Componentes afectados

- `docs/git-branch-tracking.md`: nueva guía Git en español.
- `specs/250-explicar-como-consultar-el-upstream-de-una-rama-git/`: SDD y
  trazabilidad de la Issue.

## Estrategia de implementación

1. Seguir el estilo de las guías Git existentes: título descriptivo, bloques
   `bash`, salida ilustrativa y explicación concisa.
2. Documentar que `git branch -vv` marca la rama local actual y muestra, cuando
   exista, la referencia remota de seguimiento entre corchetes.
3. Documentar que `git rev-parse --abbrev-ref --symbolic-full-name @{upstream}`
   devuelve la referencia de seguimiento de la rama actual y puede terminar con
   un error si esta no existe.
4. Confirmar que ambos comandos son consultas y que la guía no configura
   upstreams ni publica cambios.

## Verificación

- Revisar `docs/git-branch-tracking.md` para confirmar los dos comandos, ambos
  casos de upstream y la aclaración de solo consulta.
- Ejecutar `git diff --check` para validar el formato del parche.
- Revisar el estado y diff de los cambios para confirmar que solo se incluyen la
  guía y el SDD, excluyendo `.workflow/issues/250.json`.
