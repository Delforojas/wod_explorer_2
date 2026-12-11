#!/usr/bin/env python3
"""Elimina el JSON local de contexto de una issue: .workflow/issues/<N>.json

Uso: python3 scripts/clean_issue.py <numero-issue> [--yes]
"""

import subprocess
import sys
from pathlib import Path


def git(*args):
    result = subprocess.run(["git", *args], text=True, capture_output=True)
    if result.returncode != 0:
        raise RuntimeError(result.stderr.strip())
    return result.stdout.strip()


def confirm(question):
    return input(f"{question} [s/N]: ").strip().lower() in ("s", "si", "sí")


def main():
    args = sys.argv[1:]
    skip_confirm = "--yes" in args
    args = [arg for arg in args if arg != "--yes"]

    if len(args) != 1 or not args[0].isdigit():
        sys.exit("Uso: python3 scripts/clean_issue.py <numero-issue> [--yes]")

    issue = args[0]

    try:
        root = Path(git("rev-parse", "--show-toplevel"))
        relative = f".workflow/issues/{issue}.json"
        path = root / relative

        if not path.is_file():
            print(f"No existe {relative}. Nada que eliminar.")
            return

        # Si el archivo está versionado, borrarlo dejaría un cambio en Git.
        if git("ls-files", relative):
            sys.exit(
                f"BLOCKED: {relative} está versionado en Git. "
                "No se elimina para no dejar cambios pendientes."
            )

        if not skip_confirm and not confirm(f"¿Eliminar {relative}?"):
            print("Cancelado.")
            return

        path.unlink()
        print(f"Eliminado {relative}")
    except RuntimeError as error:
        sys.exit(f"ERROR: {error}")


if __name__ == "__main__":
    main()


