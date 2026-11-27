# Consultar el upstream de una rama Git

## Ver la rama local y su seguimiento

Para listar las ramas locales, identificar cuál está activa y ver su rama
remota de seguimiento cuando exista, usa:

```bash
git branch -vv
```

Por ejemplo, una rama local con upstream puede mostrarse así:

```text
* main 7a1b2c3 [origin/main] docs: actualizar la guía Git
```

El asterisco indica que `main` es la rama local activa. El nombre entre
corchetes, `origin/main`, es su upstream: la referencia remota de seguimiento.
No es una rama local distinta.

Una rama sin upstream no muestra la referencia entre corchetes:

```text
* docs/guia-upstream 4d5e6f7 docs: crear guía de seguimiento
```

En ese caso, la rama local existe y está activa, pero Git no tiene configurada
una rama remota de seguimiento para ella.

## Consultar el upstream de la rama actual

Para obtener solo el nombre del upstream de la rama local actual, ejecuta:

```bash
git rev-parse --abbrev-ref --symbolic-full-name @{upstream}
```

Si la rama actual tiene seguimiento remoto, el resultado puede ser:

```text
origin/main
```

Si no tiene upstream, el comando termina con un error que indica que no hay
una rama de seguimiento configurada. Por ejemplo:

```text
fatal: no upstream configured for branch 'docs/guia-upstream'
```

Ese error no indica que la rama local sea inválida; solo confirma que todavía
no tiene una relación de seguimiento remoto definida.

Ambos comandos son consultas: no configuran un upstream, no modifican las
ramas y no publican cambios.
