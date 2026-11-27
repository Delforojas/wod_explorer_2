# Tasks - Issue #252

- [x] Crear `docs/git-branch-current.md` con el comando, la interpretación de
  rama activa y `HEAD` desacoplado, ejemplos y la aclaración de solo lectura.
  Dependencias: SDD aprobado.
- [x] Revisar la guía, ejecutar las verificaciones documentales y confirmar que
  los cambios se limitan a la guía y al SDD, excluyendo
  `.workflow/issues/252.json`. Dependencias: creación de la guía.
- [x] Sincronizar esta lista con la implementación y las verificaciones
  realizadas. Dependencias: verificación documental y de formato.

## Validación posterior requerida

La ejecución manual de `/commit-issue2 252` es el objeto de prueba de la
Issue, pero requiere staging y una autorización humana para cualquier commit.
Se realiza después de este handoff y no puede ejecutarse en las fases 4--9.
Debe registrar el resultado real (`COMMIT_CREATED`, `BLOCKED` o `CANCELLED`),
sin push, merge, cierre automático ni inclusión de `.workflow/issues/252.json`.
