#!/usr/bin/env python3
"""Cierra el ciclo de una Issue en un solo comando, por este orden:

  1. clean_issue.py N --yes   → borra .workflow/issues/N.json (sin versionar)
  2. copy_changes             → calcula la línea de archivos con cambios
  3. commit_issue.py N        → el campo «Archivos:» se rellena solo
  4. merge_issue.py N         → integra la rama en main y hace push
  5. close_issue.py N         → cierra la Issue en GitHub como completada
  6. deploy_production.py     → lleva main a producción

Las confirmaciones de cada script se mantienen ([s/N]). Si un paso falla o
se cancela, la cadena se detiene y no se ejecutan los siguientes.

Uso: python3 scripts/ship_issue.py <numero-issue>
"""

import os
import re
import shlex
import subprocess
import sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))

import copy_changes  # noqa: E402  (mismo directorio)


def git(*args, check=True):
    result = subprocess.run(["git", *args], text=True, capture_output=True)
    if check and result.returncode != 0:
        raise RuntimeError(result.stderr.strip() or result.stdout.strip())
    return result


def out(*args):
    return git(*args).stdout.strip()


def confirm(question):
    return input(f"{question} [s/N]: ").strip().lower() in ("s", "si", "sí")


def step(number, title):
    print(f"\n{'=' * 60}\n[{number}/6] {title}\n{'=' * 60}")


def run_script(name, *args, env=None):
    result = subprocess.run(
        [sys.executable, str(SCRIPTS / name), *args],
        env={**os.environ, **(env or {})},
    )
    if result.returncode != 0:
        sys.exit(f"\nSTOPPED: {name} terminó con error o se canceló. "
                 "No se ejecutan los pasos siguientes.")


def find_issue_branch(issue):
    pattern = re.compile(rf"^[^/]+/{re.escape(issue)}-")
    branches = out("for-each-ref", "--format=%(refname:short)", "refs/heads/")
    matches = [b for b in branches.splitlines() if pattern.match(b)]
    return matches[0] if len(matches) == 1 else None


def main():
    # Que los mensajes salgan en orden con la salida de los subscripts.
    sys.stdout.reconfigure(line_buffering=True)

    if len(sys.argv) != 2 or not sys.argv[1].isdigit():
        sys.exit("Uso: python3 scripts/ship_issue.py <numero-issue>")

    issue = sys.argv[1]

    try:
        root = Path(out("rev-parse", "--show-toplevel"))
        os.chdir(root)

        branch = out("branch", "--show-current")
        if not re.search(rf"^[^/]+/{re.escape(issue)}-", branch):
            sys.exit(f"BLOCKED: estás en '{branch}', que no es la rama de la Issue #{issue}.")

        print(f"\n=== ENTREGAR ISSUE #{issue} ===")
        print(f"Rama: {branch}")
        print("Pasos: limpiar JSON → archivos → commit → merge a main → cerrar Issue → producción")
        if not confirm("¿Empezar?"):
            sys.exit("Cancelado.")

        # 1. Limpiar el JSON local del workflow
        step(1, f"Limpiar .workflow/issues/{issue}.json")
        run_script("clean_issue.py", issue, "--yes")

        # 2. Calcular los archivos con cambios
        step(2, "Archivos con cambios")
        files = copy_changes.changed_files()
        if not files:
            sys.exit("STOPPED: no hay archivos con cambios para el commit.")
        for state, path in files:
            print(f"  {state} {path}")
        line = " ".join(shlex.quote(path) for _, path in files)
        print(f"\n{line}")
        copy_changes.copy_to_clipboard(line)  # por si hace falta pegarla a mano

        # 3. Commit (el campo «Archivos:» llega relleno)
        step(3, "Commit")
        run_script("commit_issue.py", issue, env={"CISSUE_FILES": line})

        # 4. Merge a main y push
        step(4, "Merge a main")
        run_script("merge_issue.py", issue)

        # merge_issue sale sin error también cuando se cancela: se comprueba.
        issue_branch = find_issue_branch(issue) or branch
        merged = git("merge-base", "--is-ancestor", issue_branch, "main", check=False)
        git("fetch", "origin", "main", check=False)
        pushed = out("rev-parse", "main") == out("rev-parse", "origin/main")
        if merged.returncode != 0 or not pushed:
            sys.exit("\nSTOPPED: la rama no está integrada y publicada en main. "
                     "No se despliega a producción.")

        # 5. Cerrar la Issue en GitHub
        step(5, "Cerrar la Issue")
        run_script("close_issue.py", issue)

        # 6. Producción
        step(6, "Desplegar a producción")
        run_script("deploy_production.py")

        print(f"\nSHIPPED: Issue #{issue} integrada en main, cerrada y desplegada a producción.")

    except (RuntimeError, OSError) as error:
        sys.exit(f"\nBLOCKED: {error}")
    except KeyboardInterrupt:
        sys.exit("\nInterrumpido.")


if __name__ == "__main__":
    main()
