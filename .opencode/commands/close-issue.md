---
description: Stage and commit approved Issue changes
agent: git-local
---

# Commit Issue #$1

If $1 is empty or not numeric, return BLOCKED.
Run each step once. Never go back to a previous step.
Never push, merge, switch branches or run full `git diff`.

## 1. Preflight (one bash call)

`rm -f -- .workflow/issues/$1.json; git branch --show-current; git status --porcelain; git diff --stat`

If not inside a repo or on main/master, return BLOCKED.

## 2. Propose (one message, then wait)

Show:

- Issue-related files to stage
- Unrelated files (will NOT be staged)
- Proposed Conventional Commit message

Ask the user to confirm or edit. Wait.

## 3. Commit (one bash call)

`git add -- <approved-paths> && git commit -m "<approved-message>" && git show --stat --oneline HEAD`

## 4. Report

Return COMMIT_CREATED with the SHA and files from the output,
or BLOCKED with the exact error. Stop.