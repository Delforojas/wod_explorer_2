---
description: Review, stage and commit approved Issue changes
agent: git-local
---

# Commit Issue

Create a local commit for GitHub Issue #$1.

Execute only Git review, staging and commit operations.

Do not modify application code, push, merge,
switch branches or update GitHub Issues.

Load and apply:
`.opencode/commands/guardarails/commit.md`

## 1. Verify Repository

Execute the required Repository Guard checks.

Require REPOSITORY_PASS.

If BLOCKED, stop immediately.

Do not repeat checks already completed successfully
unless the repository state has changed.

## 2. Clean Local Issue Context

Target only:

`.workflow/issues/$1.json`

Verify the file belongs to Issue #$1,
is untracked, regular and not a symlink.

If absent, continue.

If verified, delete only this exact file.

Never use wildcard deletion.

If verification fails, stop.

## 3. Select Issue Files

Identify modified, staged and untracked files.

Separate Issue-related files from unrelated changes.

Ask the user to select the exact files.

Wait for explicit authorization.

Never automatically stage files.

## 4. Stage Approved Files

Execute:

`git add -- <approved-paths>`

Only use the exact approved paths.

Execute the Staging Guard.

Require STAGING_PASS.

Stop on unauthorized or unexpected staged content.

## 5. Create Commit

Propose a Conventional Commit message.

Show the approved file list and exact message.

Request explicit user confirmation.

Record HEAD_BEFORE.

Execute `git commit` exactly once.

Do not retry automatically.

## 6. Verify Commit

Execute the Commit Verification Guard.

Require COMMIT_VERIFIED.

Report the real commit SHA, message,
committed files and remaining changes.

Return COMMIT_CREATED only after verification.

Never push or merge.

If verification fails or is incomplete,
return BLOCKED or INCOMPLETE.
