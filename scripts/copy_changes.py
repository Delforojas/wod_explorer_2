#!/usr/bin/env python3
"""Lista los archivos con cambios (git status) y los copia al portapapeles
en una sola línea, separados por espacios, listos para pegar en `commit N`.

Excluye los JSON locales de .workflow/issues y .claude/settings.local.json.

Uso: python3 scripts/copy_changes.py
"""

import re
import shlex
import shutil
import subprocess
import sys

EXCLUDED = (
    re.compile(r"\.workflow/issues/\d+\.json"),
    re.compile(r"\.claude/settings\.local\.json"),
)


def changed_files():
    # -z: rutas sin escapar y relativas a la raíz del repositorio.
    result = subprocess.run(
        ["git", "status", "--porcelain", "-z", "--untracked-files=all"],
        capture_output=True,
    )
    if result.returncode != 0:
        sys.exit(f"ERROR: {result.stderr.decode().strip()}")

    entries = result.stdout.decode().split("\0")
    files = []
    index = 0
    while index < len(entries):
        entry = entries[index]
        index += 1
        if not entry:
            continue
        state, path = entry[:2], entry[3:]
        # En un renombrado, la siguiente entrada es la ruta antigua: se omite.
        if "R" in state or "C" in state:
            index += 1
        if any(pattern.fullmatch(path) for pattern in EXCLUDED):
            continue
        files.append((state, path))
    return files


def copy_to_clipboard(text):
    for command in (["pbcopy"], ["wl-copy"], ["xclip", "-selection", "clipboard"]):
        if shutil.which(command[0]):
            subprocess.run(command, input=text.encode(), check=True)
            return True
    return False


def main():
    files = changed_files()
    if not files:
        print("No hay archivos con cambios.")
        return

    print("Archivos con cambios:")
    for state, path in files:
        print(f"  {state} {path}")

    line = " ".join(shlex.quote(path) for _, path in files)
    print(f"\n{line}\n")

    if copy_to_clipboard(line):
        print(f"✓ {len(files)} archivos copiados al portapapeles. Pégalos en «Archivos:».")
    else:
        print("No se encontró herramienta de portapapeles; copia la línea de arriba.")


if __name__ == "__main__":
    main()
