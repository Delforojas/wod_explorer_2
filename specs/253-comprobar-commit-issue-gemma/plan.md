# Plan de implementación

## Enfoque

Añadir una única guía Markdown en `docs/`. Explicará que el formato corto usa
dos columnas: índice y directorio de trabajo. Así se puede presentar el espacio
inicial o final como parte del indicador, evitando interpretaciones ambiguas de
` M` y `M `.

## Componentes afectados

- `docs/git-status-short-basics.md`: documentación nueva para la salida corta
  de Git.
- `specs/253-comprobar-commit-issue-gemma/`: trazabilidad de requisitos,
  planificación y tareas.

No se afectan frontend, backend, base de datos, configuración ni comandos de
OpenCode.

## Estrategia

1. Crear el SDD con el alcance limitado a documentación y la separación clara
   entre esta fase de desarrollo y la posterior prueba de `/commit-issue`.
2. Crear la guía con las definiciones pedidas y un bloque de salida ficticio.
3. Revisar contenido, alcance y cambios no relacionados.
4. Ejecutar comprobaciones de Markdown y de estado de Git aplicables al cambio
   documental.

## Verificación

- Confirmar que la guía contiene `??`, ` M` y `M `, además de un bloque de
  ejemplo y su interpretación.
- Revisar el diff para comprobar que solo existen la guía, el SDD y el contexto
  local preparado no rastreado.
- Ejecutar las comprobaciones de verificación y revisión establecidas por el
  workflow. No aplican lint, tests ni build de frontend o backend porque no se
  modifican esos componentes.
