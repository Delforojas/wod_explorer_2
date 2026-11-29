# Consultar la rama Git activa

Para mostrar únicamente el nombre de la rama local activa, ejecuta:

```bash
git branch --show-current
```

Cuando `HEAD` está asociado a una rama local, el comando imprime su nombre. Por
ejemplo:

```text
feat/252-validar-commit-issue2-con-git-local-y-gemma
```

Si el comando no muestra ningún nombre, `HEAD` está desacoplado: apunta
directamente a un commit en lugar de a una rama local. Por ejemplo, tras
consultar un commit concreto:

```text

```

El comando solo consulta el estado actual de Git. No modifica ramas, archivos,
el staging ni los remotos.
