# Spec: auditoria de comandos OpenCode y scripts Python

## Objetivo

Auditar el ciclo local `prepare -> dev -> commit -> merge -> close` basado en
los archivos reales del repositorio y establecer un contrato documentado entre
los comandos de OpenCode, el agente `git-local` y los scripts Python
existentes.

## Alcance

- Crear un informe de auditoria con el inventario de responsabilidades y el
  ciclo de vida de `.workflow/issues/<issue>.json`.
- Clasificar cada observacion de la Issue como observada, confirmada o
  pendiente, con evidencia de archivo y pasos de reproduccion no destructivos.
- Documentar una matriz `comando -> agente/script -> entradas -> guard ->
  salida`.
- Proponer correcciones pequenas como trabajo futuro, incluyendo alcance,
  prueba de regresion y condicion de aceptacion.

## Fuera de alcance

- Modificar comandos de OpenCode, agentes, guards o scripts Python.
- Ejecutar el workflow completo, staging, commits, push, merge o cierre de
  Issues.
- Cambios de frontend, backend, base de datos, dependencias o refactorizacion
  masiva.

## Comportamiento esperado

El informe permite identificar de forma reproducible que componente ejecuta
cada fase, que entradas y protecciones aplica, que ocurre con el JSON local y
que correcciones deben abrirse como subtareas o Issues independientes antes de
modificar el workflow.

## Criterios de aceptacion

1. Existe un diagnostico basado en archivos reales con pasos de reproduccion
   para cada problema confirmado.
2. Existe una matriz clara `comando -> agente/script -> entradas -> guard ->
   salida` del workflow.
3. El informe diferencia lo observado, lo confirmado y lo pendiente.
4. Cada correccion propuesta define alcance, prueba de regresion y condicion
   de aceptacion.
5. No se realizan push, merge, cierres de otras Issues ni modificaciones de
   guards sin revision y autorizacion.
6. Las correcciones funcionales se proponen como subtareas o Issues pequenas;
   no se implementan en esta Issue.

## Restricciones

- La documentacion se redacta en espanol y no incluye secretos ni valores del
  entorno local.
- Las conclusiones deben citar rutas y lineas actuales, sin inferir resultados
  de ejecuciones no realizadas.
- El JSON local de la Issue es evidencia preparada del workflow y no forma
  parte de la implementacion ni del futuro commit.
