#!/usr/bin/env python3
"""Lleva main a producción: fast-forward de chore/production-deployment a main y push.

Render despliega desde la rama de producción, que se mantiene separada de main.
Solo avanza en fast-forward: si producción tiene commits que main no tiene, se detiene.

Uso: python3 scripts/deploy_production.py [--yes]
"""

import re
import subprocess
import sys
from pathlib import Path

MAIN = "main"
PRODUCTION = "chore/production-deployment"
REMOTE = "origin"


def git(*args, check=True):
    result = subprocess.run(["git", *args], text=True, capture_output=True)
    if check and result.returncode != 0:
        raise RuntimeError(result.stderr.strip() or result.stdout.strip())
    return result.stdout.strip()


def confirm(question):
    return input(f"{question} [s/N]: ").strip().lower() in ("s", "si", "sí")


def validate_git_state():
    git_dir = Path(git("rev-parse", "--absolute-git-dir"))
    for marker in ("MERGE_HEAD", "CHERRY_PICK_HEAD", "REVERT_HEAD"):
        if (git_dir / marker).exists():
            raise RuntimeError(f"Operación Git pendiente: {marker}")
    for directory in ("rebase-merge", "rebase-apply"):
        if (git_dir / directory).exists():
            raise RuntimeError("Hay un rebase pendiente.")


def validate_worktree():
    # Los JSON locales de .workflow y la configuración local de Claude no cuentan.
    pending = []
    for line in git("status", "--porcelain", "--untracked-files=all").splitlines():
        state, path = line[:2], line[3:]
        if state == "??" and (
            re.fullmatch(r"\.workflow/issues/\d+\.json", path)
            or path == ".claude/settings.local.json"
        ):
            continue
        pending.append(line)
    if pending:
        raise RuntimeError(
            "Hay cambios pendientes; haz commit o guárdalos antes de desplegar:\n"
            + "\n".join(pending)
        )


def main():
    args = sys.argv[1:]
    skip_confirm = "--yes" in args
    if [arg for arg in args if arg != "--yes"]:
        sys.exit("Uso: python3 scripts/deploy_production.py [--yes]")

    original = None
    try:
        root = Path(git("rev-parse", "--show-toplevel"))
        if Path.cwd().resolve() != root.resolve():
            raise RuntimeError("Ejecuta el script desde la raíz del repositorio.")

        validate_git_state()
        validate_worktree()

        original = git("branch", "--show-current")
        if not original:
            raise RuntimeError("Git está en detached HEAD.")

        print("\n=== MAIN → PRODUCCIÓN ===")

        print(f"\n[1/5] Actualizando {MAIN} y {PRODUCTION} desde {REMOTE}...")
        git("fetch", REMOTE, MAIN, PRODUCTION)

        git("switch", MAIN)
        git("merge", "--ff-only", f"{REMOTE}/{MAIN}")

        # Producción solo puede avanzar: comprobar que main la contiene.
        is_ancestor = subprocess.run(
            ["git", "merge-base", "--is-ancestor", f"{REMOTE}/{PRODUCTION}", MAIN],
            capture_output=True,
        ).returncode == 0
        if not is_ancestor:
            raise RuntimeError(
                f"{PRODUCTION} tiene commits que no están en {MAIN}. "
                "No se puede hacer fast-forward; revísalo a mano."
            )

        pending = git("log", "--oneline", f"{REMOTE}/{PRODUCTION}..{MAIN}")
        if not pending:
            print(f"\nProducción ya está al día con {MAIN}. Nada que desplegar.")
            return

        print(f"\n[2/5] Commits que van a producción:\n{pending}")

        if not skip_confirm and not confirm(f"\n¿Desplegar estos commits en {PRODUCTION}?"):
            print("Cancelado. No se ha cambiado nada en el remoto.")
            return

        print(f"\n[3/5] Cambiando a {PRODUCTION}...")
        git("switch", PRODUCTION)
        git("merge", "--ff-only", f"{REMOTE}/{PRODUCTION}")

        print(f"\n[4/5] Avanzando {PRODUCTION} hasta {MAIN} (fast-forward)...")
        git("merge", "--ff-only", MAIN)

        print(f"\n[5/5] Subiendo {PRODUCTION} a {REMOTE}...")
        git("push", REMOTE, PRODUCTION)

        print(f"\n✓ Producción actualizada a {git('rev-parse', '--short', MAIN)}. "
              "Render iniciará el despliegue.")
    except RuntimeError as error:
        sys.exit(f"\nERROR: {error}")
    finally:
        # Volver siempre a la rama en la que estabas.
        if original and git("branch", "--show-current", check=False) != original:
            git("switch", original, check=False)
            print(f"\nDe vuelta en {original}.")


if __name__ == "__main__":
    main()
