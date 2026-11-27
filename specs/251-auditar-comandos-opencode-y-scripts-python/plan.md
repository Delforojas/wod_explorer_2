# Plan: auditoria de comandos OpenCode y scripts Python

## Enfoque tecnico

La Issue es documental y de diseno. Se inspeccionan los archivos existentes y
se publica un unico informe de auditoria, sin cambiar el comportamiento del
workflow. El informe separa la evidencia estatica del repositorio de los
resultados que requeririan ejecutar OpenCode en una sesion externa.

## Componentes afectados

- Nuevo: `docs/workflow-audit-251.md`.
- Nuevo: SDD en `specs/251-auditar-comandos-opencode-y-scripts-python/`.
- Solo como fuentes de evidencia: `.opencode/commands/*.md`,
  `.opencode/agents/git-local.md`, `scripts/*_issue.py`, `.gitignore` y la
  configuracion local de aliases.

## Estrategia de implementacion

1. Inventariar las fases de los comandos de OpenCode y los scripts Python que
   siguen presentes, indicando cual es la ruta documentada para cada fase.
2. Comparar las observaciones de la Issue contra las rutas y lineas actuales;
   marcar como pendientes los aspectos que no pueden reproducirse de forma
   segura desde este workflow.
3. Documentar el ciclo del JSON temporal, incluidos los JSON versionados que
   contradicen su uso temporal.
4. Convertir los defectos confirmados en propuestas independientes y
   verificables, sin editar el codigo de esos componentes.

## Verificacion

- Validar que `.workflow/issues/251.json` contiene el numero 251 y estado
  `OPEN` como fuente preparada.
- Validar sintaxis JSON del contexto local con `jq`.
- Ejecutar `git diff --check` sobre los cambios de la Issue.
- Verificar que el informe contiene las secciones de matriz, clasificacion,
  reproduccion, ciclo de vida y propuestas.
- Inspeccionar el diff y el estado Git final para confirmar que solo se crearon
  el SDD y el informe de auditoria, aparte del JSON preparado no rastreado.
