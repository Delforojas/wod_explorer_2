---
description: Review, stage and commit Issue changes with Git
agent: git-local
---

# Commit Issue

Create a local Git commit for Issue #$1.

Execute this workflow using the real Bash tool.

Do not invoke Python scripts, other agents or workflows.

Do not implement code, modify application files, delete files,
push, merge or update GitHub Issues.

Execute steps sequentially, exactly once.

After a successful step, advance to the next step.
Never restart a completed step.

If a required check fails, report BLOCKED and stop.

## 1. Verify Repository State

### 1.1. Verify Branch

Execute:

```bash
git branch --show-current
```

Verify:

- The branch name is not empty.
- The branch is not `main` or `master`.
- The branch matches the pattern `<prefix>/$1-<slug>`.

If any condition fails, report BLOCKED and stop.

### 1.2. Verify Git Conflicts

Execute:

```bash
git ls-files -u
```

If the output is not empty, report BLOCKED and stop.

### 1.3. Verify Pending Merge

Execute:

```bash
git rev-parse -q --verify MERGE_HEAD
```

Interpret the result:

- If MERGE_HEAD exists, report BLOCKED.
- If MERGE_HEAD does not exist, continue.

### 1.4. Verify Staging

Execute:

```bash
git diff --cached --name-only
```

If the output is not empty, report BLOCKED.

Message:

"BLOCKED: There are already staged files.
Review them before running commit-issue."

If staging is empty, continue.

Step 1 is complete.

Do not execute Step 1 again.

## 2. Show Repository Changes

Display the Issue number and current branch.

Execute:

```bash
git status --short
git diff --stat
```

Show both command outputs.

If `git status --short` is empty, display:

"Sin cambios"

If `git diff --stat` is empty, display:

"Sin cambios rastreados"

Untracked files are allowed.

Their presence must not cause BLOCKED.

Step 2 is complete.

## 3. Select Issue Files

Ask the user:

"Introduce los archivos que pertenecen a la Issue.
Separa las rutas con espacios.
Usa comillas si contienen espacios.
Pulsa Enter sin escribir nada para cancelar."

Wait for the user's response.

If the response is empty, report CANCELLED and stop.

Interpret the response as whitespace-separated paths,
respecting quoted paths with spaces.

Do not interpret Git status indicators such as `??`
as file paths.

Do not automatically select files.

### 3.1. Verify Paths

Execute:

```bash
git rev-parse --show-toplevel
```

For every selected path:

- Resolve the path relative to the current working directory.
- Verify that the resolved path is inside the repository root.

If any path resolves outside the repository:

Report BLOCKED and stop.

Do not stage any files.

### 3.2. Confirm Selection

Show the selected paths.

Ask:

"¿Añadir exclusivamente esos archivos? [s/N]"

Accept only:

- s
- si
- sí

Any other response means CANCELLED.

Do not continue without explicit approval.

Step 3 is complete.

## 4. Stage Selected Files

Execute once:

```bash
git add -- <approved-paths>
```

Replace `<approved-paths>` with the exact paths
authorized by the user.

Do not include Git status indicators.

Never execute `git add .` or `git add -A`.

If Git reports an error, report BLOCKED and stop.

### 4.1. Show Staged Changes

Execute:

```bash
git diff --cached --stat
git diff --cached
git diff --cached --name-only
```

Show the staged file list and staged diff.

If `git diff --cached --name-only` is empty:

Report:

"BLOCKED: no hay cambios para confirmar."

Stop.

### 4.2. Verify Staged Integrity

Execute:

```bash
git diff --cached --check
```

If the command fails, report BLOCKED.

If it succeeds, continue.

Step 4 is complete.

Do not return to Step 1.

## 5. Propose Commit Message

Read the current branch name obtained in Step 1.

Split the branch name at the first `/`.

Use the first part as the commit prefix.

Use the remaining part as the description,
removing the initial `$1-` and replacing
hyphens with spaces.

Build the default message:

`<prefix>: <description> (#$1)`

Show:

"Mensaje propuesto: <default-message>"

Ask:

"Mensaje (Enter para aceptar):"

Wait for the user's response.

- If empty, use the default message.
- Otherwise, use the exact message provided.

### 5.1. Confirm Commit

Ask:

"¿Crear el commit con estos cambios? [s/N]"

Accept only:

- s
- si
- sí

If the user does not approve:

Report CANCELLED.

The staged files must remain unchanged.

Stop.

If approved, continue to Step 6.

## 6. Create Commit

Execute:

```bash
git commit -m "<approved-message>"
```

Replace `<approved-message>` with the message
accepted or provided by the user.

If Git reports an error, report BLOCKED and stop.

Do not retry automatically.

Step 6 is complete.

## 7. Final Verification

Execute:

```bash
git rev-parse --short HEAD
```

Report:

- COMMIT_CREATED
- Issue number
- Active branch
- Commit hash
- Commit message

Finish with:

"No se ha realizado push ni merge."

## Final Rules

- Use real Bash tool executions.
- Never simulate Git outputs.
- Never repeat successful steps.
- Never restart the workflow because files are untracked.
- Never stage files without user authorization.
- Never approve a commit on behalf of the user.
- Never delete the local Issue JSON.
- Never execute push or merge.
- Stop immediately on any failed required check.

Final state:

COMMIT_CREATED

Otherwise:

BLOCKED or CANCELLED.
