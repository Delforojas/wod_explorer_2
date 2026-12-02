---
description: Merge and publish a completed Issue
agent: git-local
---

# Merge Issue #$1

Run each step once, in order. Never go back to a previous step.
Use only the commands below. Never invent output or SHAs.
Never stage, reset, rebase, abort, delete branches, close Issues
or resolve conflicts. On any failure report BLOCKED with the
exact error and stop.

## 1. Preflight

Run once:

`scripts/git/merge_preflight.sh $1`

- Output starts with `BLOCKED` → report it and stop.
- `STATE=ALREADY_PUBLISHED` → go to step 4.
- `STATE=PUBLISH_PENDING` → go to step 3.
- `STATE=MERGE_PENDING` → go to step 2.
  Use the `BRANCH` value exactly as printed.

## 2. Merge

Show BRANCH, BRANCH_SHA, COMMITS and FILES from the preflight.

Ask: "¿Autorizas cambiar a main, actualizarla e integrar <BRANCH>?"
Wait. If declined → CANCELLED, go to step 4.

Run once:

`git switch main && git pull --ff-only origin main && git merge --no-ff --no-edit <BRANCH> && git log --oneline origin/main..main`

## 3. Publish

Show the commits pending publication (from step 2 output,
or UNPUSHED from the preflight).

Ask: "¿Autorizas publicar con git push origin main?"
Wait. If declined → MERGED_LOCALLY, go to step 4.

Run once:

`git push origin main && git fetch origin main && git rev-parse main origin/main && git merge-base --is-ancestor <BRANCH> origin/main && echo VERIFIED`

MERGE_PUBLISHED only if `VERIFIED` is printed and both SHAs
are identical. Otherwise BLOCKED.

## 4. Report

Issue, BRANCH, BRANCH_SHA, final main SHA and one state:
MERGE_PUBLISHED, ALREADY_PUBLISHED, MERGED_LOCALLY,
CANCELLED or BLOCKED. Stop.
