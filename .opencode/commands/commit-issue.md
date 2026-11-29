---
description: Review, stage and commit approved Issue changes
agent: git-local
---

# Commit Issue

Create a local commit for GitHub Issue **#$1**.

This command performs only Git review, staging and commit operations.

Do not implement code, modify application files,
push, merge or update GitHub Issues.

The only permitted file deletion is the verified
local Issue JSON defined in Step 2.

## 1. Verify Repository State

Execute the following commands once:

```bash
git status --short
git branch --show-current
git ls-files -u
git diff --cached --name-only
```

Verify:

- The current branch is not main or master.
- The current branch belongs to Issue #$1.
- No unresolved Git conflicts exist.
- No merge or rebase is in progress.
- No files are already staged.

Modified and untracked files are allowed.

An empty output from a Git command is not a failure
when its exit code is 0.

If all checks pass:

- Mark Step 1 as PASS.
- Continue immediately to Step 2.
- Do not repeat Step 1.

If a check fails or cannot be verified:

- Report BLOCKED with the specific reason.
- Stop.

## 2. Clean Local Issue Context

Target file:

`.workflow/issues/$1.json`

Before deletion, verify:

- The file belongs to the requested Issue #$1.
- The file is untracked by Git.
- The file is a regular file, not a symbolic link.
- The file is located inside `.workflow/issues/`.
- No other files will be affected.

If the file does not exist, continue.

If any safety check fails, report BLOCKED.
Never delete a tracked file or symbolic link.

After successful verification, execute:

```bash
rm -- ".workflow/issues/$1.json"
```

Do not ask for user confirmation.

Verify that the file no longer exists.

Continue to the next workflow step.

## 3. Select Issue Files

Show:

- Files belonging to the Issue.
- Unrelated modified files.
- Untracked files.
- Already staged files, if any.

Never use `git add .` or `git add -A`.

Never stage unrelated files.

Ask the user to specify the exact files to include.

Do not select files automatically.

Wait for the user's selection.

Once the user has selected the files, continue to Step 4.

Never restart repository verification because files are untracked.

## 4. Stage Approved Files

After the user explicitly selects the files in Step 3,
treat that selection as authorization to stage exactly those files.

Execute:

```bash
git add -- <approved-files>
```

Then verify:

```bash
git diff --cached --stat
git diff --cached --check
git diff --cached
```

If staged content includes unrelated changes, STOP.

Do not automatically discard or restore user changes.

Do not return to Step 1.

Do not execute prepare-issue verification rules.

Run git add only with the approved files.

## 5. Create Commit

Propose a Conventional Commit message based on the actual Issue:

`feat(frontend): descripcion breve (#$1)`

Use `fix`, `docs`, `refactor` or another appropriate type when applicable.

Show the exact message and staged file list.

Ask for explicit confirmation before committing.

After confirmation, run:

```bash
git commit -m "<approved-message>"
```

## 6. Final Verification

Run:

```bash
git status
git log -1 --oneline
```

Report:

- Issue number.
- Active branch.
- Commit hash.
- Commit message.
- Committed files.
- Remaining uncommitted changes.

## Final State

COMMIT_CREATED

Do not execute merge, push, branch deletion or `/finish-issue`.

If any required check fails, report BLOCKED.
