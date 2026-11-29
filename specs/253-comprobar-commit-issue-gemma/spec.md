# Issue #253: Comprobar /commit-issue con Gemma

## Objetivo

Crear una guía breve que explique la salida de `git status --short` para que la
prueba posterior de `/commit-issue` pueda interpretar correctamente los cambios
nuevos y modificados.

## Alcance

- Crear `docs/git-status-short-basics.md`.
- Explicar qué muestra `git status --short`.
- Definir los indicadores `??`, ` M` y `M `.
- Incluir una salida ficticia y su interpretación.
- Crear los documentos SDD de esta Issue.

## Fuera de alcance

- Modificar la aplicación, su configuración, agentes, scripts Python o
  comandos de OpenCode.
- Ejecutar `/commit-issue`, hacer staging o crear un commit. La Issue reserva
  esa prueba para el workflow posterior y este comando se limita a las fases
  4 a 9.

## Comportamiento esperado

La guía debe describir el formato de dos columnas de `git status --short` y
permitir distinguir un archivo no rastreado, un cambio solo en el directorio de
trabajo y un cambio solo en el área de staging. El ejemplo debe usar rutas
ficticias y explicar cada línea sin depender del estado real del repositorio.

## Criterios de aceptación

- [ ] Existe `docs/git-status-short-basics.md` con una explicación breve de
  `git status --short`.
- [ ] La guía explica correctamente `??`, ` M` y `M `.
- [ ] La guía contiene una salida ficticia y su interpretación.
- [ ] No se modifican archivos fuera de la guía y del SDD de la Issue.
- [ ] La prueba explícita de `/commit-issue` queda preparada para el workflow
  posterior, sin staging ni commit durante este comando.

## Restricciones

- La documentación se redacta en español.
- No se añaden dependencias ni cambios de arquitectura.
- La preparación local `.workflow/issues/253.json` es contexto de workflow y
  no pertenece a los cambios funcionales de la Issue.
