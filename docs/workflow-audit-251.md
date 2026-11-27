# Auditoria del workflow local de Issues

## Alcance y evidencia

Este diagnostico corresponde a la Issue #251 y se basa en el contenido actual
de los comandos de OpenCode, el agente local, los scripts Python y la
configuracion local de aliases. No ejecuta staging, commits, merges, pushes ni
cierres de Issues. Las lineas citadas son evidencia estatica; una sesion de
OpenCode no ejecutada no se presenta como prueba.

## Inventario de responsabilidades

| Fase | Ruta documentada | Responsable | Funcion |
| --- | --- | --- | --- |
| Prepare | `/prepare-issue` | agente `git-local` | valida el arbol, actualiza `main`, crea la rama y guarda el JSON local. |
| Dev | `/dev-issue` | agente `build` | crea SDD, implementa, verifica y revisa sin hacer operaciones Git de entrega. |
| Commit | `/commit-issue` | agente `git-local` | revisa, elimina de forma exacta el JSON local verificado, solicita los archivos y crea el commit. |
| Merge | `/merge-issue` | agente `git-local` | verifica la rama, actualiza `main`, solicita autorizacion para merge y push, y verifica el remoto. |
| Close | `/close-issue` | agente `git-local` | verifica `origin/main`, solicita autorizacion explicita y cierra la Issue en GitHub. |
| Scripts heredados | `scripts/*_issue.py` | terminal y aliases de zsh | implementan flujos Python paralelos; los comandos de merge y cierre de OpenCode prohiben invocarlos. |

## Matriz de contrato

| Comando | Agente o script | Entradas | Guard o controles | Salida |
| --- | --- | --- | --- | --- |
| `/prepare-issue <n>` | `git-local` | Issue abierta, arbol limpio, `main`, nombre aprobado | estado limpio, rama existente, JSON no sobrescribible y numero validado | `PREPARED_FOR_DEV_ISSUE` y `.workflow/issues/<n>.json` no rastreado. |
| `/dev-issue <n>` | `build` | JSON preparado, rama de Issue, reglas y SDD | SDD, planning, implementation, verification y change review | `READY_FOR_STAGING`, sin staging ni commit. |
| `/commit-issue <n>` | `git-local` | rama de Issue, `READY_FOR_STAGING`, seleccion humana de rutas | conflictos, operacion Git pendiente, JSON exacto/no rastreado/no enlace, diff preparado | `COMMIT_CREATED`. |
| `/merge-issue <n>` | `git-local` | rama local unica y autorizaciones humanas | arbol limpio excepto JSON no rastreado, SHA de rama, ancestralidad y sincronizacion remota | `MERGE_PUBLISHED`, `ALREADY_PUBLISHED`, `MERGED_LOCALLY`, `CANCELLED` o `BLOCKED`. |
| `/close-issue <n>` | `git-local` | `main` publicada, rama integrada y autorizacion humana | rama, conflictos, SHA de `main` y `origin/main`, ancestralidad e Issue abierta | `ISSUE_CLOSED`, `ALREADY_CLOSED`, `CANCELLED`, `INCOMPLETE` o `BLOCKED`. |

Los scripts `prepare_issue.py`, `commit_issue.py`, `merge_issue.py` y
`close_issue.py` no son la ruta documentada de merge y cierre: los dos ultimos
comandos de OpenCode los prohiben expresamente. Su presencia conserva un
contrato paralelo que debe tratarse como legado hasta que una Issue especifica
lo unifique.

## Clasificacion de observaciones

| Tema | Estado | Evidencia | Conclusion |
| --- | --- | --- | --- |
| Saludo generico de `git-local` | Observado; reproduccion pendiente | La Issue lo reporta. `.opencode/commands/prepare-issue.md:3` selecciona `git-local` y `.opencode/agents/git-local.md:13-15` permite shell bajo confirmacion. | La configuracion muestra el agente esperado, pero no demuestra que una sesion concreta recibiera o ejecutara el comando. |
| Limpieza con comodin entre comillas | No confirmado; la observacion no coincide con la version actual | `.opencode/commands/commit-issue.md:45-70` usa `rm -- ".workflow/issues/$1.json"`. | La ruta actual es exacta y el comodin reportado no existe en este archivo. |
| Prefijo `??` al seleccionar rutas en Python | Confirmado | `scripts/commit_issue.py:67-92` solicita rutas literales, usa `shlex.split()` y las pasa a `git add --`. | Copiar el estado corto de Git como si fuera una ruta transmite `??` a Git y falla antes de crear un commit. |
| Merge Python bloquea cambios ajenos | Confirmado | `scripts/merge_issue.py:35-57` rechaza cualquier cambio que no sea un JSON no rastreado; `:118-147` repite la comprobacion antes del merge. | Un cambio rastreado ajeno bloquea el script. Guardarlo temporalmente es una alternativa manual, no una conducta autorizada automaticamente. |
| JSON temporal tras cierre Python | Confirmado | `scripts/prepare_issue.py:144-159` crea el JSON; `scripts/close_issue.py:21-108` no lo consulta ni elimina; `.gitignore` no ignora `.workflow/issues/`. | El cierre Python no puede limpiar el JSON. Ademas, `git ls-files .workflow/issues` demuestra que hay JSON historicos versionados, por lo que el contrato temporal no es consistente. |
| Alias de terminal | Confirmado | La configuracion local define `pissue`, `commit`, `merge`, `closeissue` y `close`; no define `cissue`. `scripts/commit_issue.py:27-30` anuncia `cissue`. | El mensaje de ayuda de commit no corresponde al alias disponible; `commit` puede confundirse con el nombre del comando de OpenCode. |

## Reproducciones seguras

### Seleccion de rutas Python

1. En una rama de prueba limpia, crear un archivo no rastreado que pueda
   descartarse manualmente despues de la prueba.
2. Ejecutar `python3 scripts/commit_issue.py <issue>` y avanzar solo hasta la
   solicitud `Archivos:`.
3. Introducir literalmente `?? ruta-del-archivo` y confirmar la seleccion.
4. Observar que `git add --` recibe `??` como pathspec y falla. No continuar
   hacia la confirmacion de commit.

### Bloqueo por cambios ajenos en merge Python

1. Crear una rama de prueba de Issue integrada con un commit inocuo y dejar un
   cambio rastreado sin relacion fuera de staging.
2. Ejecutar `python3 scripts/merge_issue.py <issue>` desde la raiz.
3. Observar el bloqueo emitido por `validate_worktree()` antes de cualquier
   cambio de rama. No aceptar la confirmacion de merge.

### Ciclo de vida del JSON

1. Inspeccionar `scripts/prepare_issue.py:144-159` y comprobar que crea
   `.workflow/issues/<issue>.json`.
2. Inspeccionar `scripts/close_issue.py:21-108` y comprobar que no hay una
   eliminacion o verificacion de dicho archivo.
3. Ejecutar `git ls-files .workflow/issues` para identificar JSON historicos
   ya versionados. No eliminar ninguno durante esta auditoria.

### Invocacion de OpenCode

La reproduccion queda pendiente porque requiere una sesion real del cliente
OpenCode con el comando slash y el modelo local configurado. La prueba futura
debe invocar un comando de solo lectura, conservar transcript, agente resuelto,
herramienta solicitada y resultado; no debe inferir la causa a partir de un
saludo.

## Ciclo de vida actual del JSON

1. `/prepare-issue` y `scripts/prepare_issue.py` crean el contexto local.
2. `/dev-issue` lo usa como entrada y no debe incluirlo en la implementacion.
3. `/commit-issue` define una eliminacion exacta y verificada; el script Python
   de commit no define esa eliminacion.
4. `/merge-issue` tolera JSON no rastreados solo durante su comprobacion de
   limpieza y no los modifica.
5. `/close-issue` no modifica archivos locales; `close_issue.py` tampoco
   elimina JSON.

El resultado es un ciclo ambiguo para quien usa los scripts Python o cierra una
Issue sin pasar por el comando de commit de OpenCode. La coexistencia de JSON
versionados confirma que no hay una unica politica aplicada de forma uniforme.

## Correcciones propuestas para Issues separadas

| Propuesta | Alcance acotado | Prueba de regresion | Condicion de aceptacion |
| --- | --- | --- | --- |
| Alinear alias y ayuda de commit | Elegir y documentar un unico nombre de alias sin reutilizar `commit`; actualizar solo la ayuda y documentacion asociada. | Invocar la ayuda del alias aprobado y comprobar que muestra el mismo nombre. | Ningun alias ambiguo ni mensaje de uso divergente permanece. |
| Hacer la seleccion Python resistente a salida de `git status` | Validar y rechazar indicadores de estado (`??`, `M`, `A`, `D`) antes de `git add`, con mensaje accionable. | Introducir `?? archivo` y comprobar que se rechaza antes de llamar a Git. | Ningun token de estado se interpreta como ruta; las rutas validas siguen pudiendo seleccionarse. |
| Definir una unica politica de JSON local | Decidir en una Issue si los JSON son efimeros e ignorados o evidencia versionada; actualizar solo los productores y consumidores necesarios. | Preparar, desarrollar, confirmar, integrar y cerrar una Issue de prueba sin dejar JSON inesperados ni borrar evidencia no relacionada. | El ciclo de vida queda especificado, automatizado de forma segura y cubierto por pruebas. |
| Aclarar el estado de scripts Python de merge y cierre | Documentar de forma explicita si se retiran, se mantienen o se alinean con los comandos de OpenCode, sin mezclar ambos contratos. | Ejecutar las rutas documentadas de prueba y verificar que no se recomienda un flujo prohibido. | Cada fase tiene una ruta oficial y las alternativas heredadas tienen estado inequvoco. |
| Probar la resolucion de comandos OpenCode | Anadir una prueba manual o automatizada de solo lectura para capturar comando, agente y solicitud de herramienta. | Ejecutar el smoke test y conservar el transcript estructurado. | Un saludo sin ejecucion se detecta como fallo de invocacion, no como exito. |

Ninguna propuesta se implementa en esta Issue. Cada una requiere una Issue
separada con alcance, autorizacion y verificacion propios.
