# Plan - Issue #252

## Enfoque

Crear una guía independiente en `docs/` para el comando de consulta
`git branch --show-current`. La guía describirá el resultado con una rama
activa y la salida vacía de un `HEAD` desacoplado, sin ejecutar comandos que
alteren el repositorio.

La validación de extremo a extremo de `/commit-issue2` se mantiene fuera de
estas fases: ese comando debe solicitar rutas para staging y autorización para
el commit. Se realizará únicamente después del handoff, siguiendo la secuencia
definida por la Issue y sin incluir el JSON local temporal.

## Componentes afectados

- `docs/git-branch-current.md`: nueva guía Git en español.
- `specs/252-validar-commit-issue2-git-local-gemma/`: SDD y trazabilidad de la
  Issue.

## Estrategia de implementación

1. Seguir el patrón de las guías Git existentes: título descriptivo, bloque
   `bash`, salida ilustrativa y explicación breve.
2. Documentar que el comando muestra el nombre de la rama local activa cuando
   `HEAD` está asociado a una rama.
3. Documentar que una salida vacía corresponde a `HEAD` desacoplado y mostrar
   un ejemplo de ambos casos.
4. Aclarar que el comando consulta el estado y no modifica ramas, archivos,
   staging ni remotos.
5. Mantener el alcance limitado a la guía y al SDD; no editar
   `commit-issue2.md` ni ejecutar su flujo durante estas fases.

## Verificación

- Revisar el contenido de la guía para confirmar comando, interpretación de
  salida vacía, ejemplos y carácter de solo lectura.
- Ejecutar `git diff --check` para validar el formato del parche.
- Ejecutar `git diff --no-index -- /dev/null docs/git-branch-current.md` para
  comprobar que la nueva guía no está vacía y revisar su contenido.
- Inspeccionar el diff y el estado Git final para confirmar que solo se crearon
  la guía y el SDD, aparte de `.workflow/issues/252.json`, que permanece fuera
  de la Issue.
- La ejecución manual posterior de `/commit-issue2 252` verifica los criterios
  de aceptación sobre bucles, selección explícita de rutas, staging, commit y
  resultado final. No es una verificación ejecutable en las fases 4--9 porque
  requiere autorización humana y acciones Git expresamente prohibidas aquí.
