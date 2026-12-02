
# Commit Guardrails

Applies to `/commit-issue $1`.

All checks require actual Bash execution and
real Git evidence.

Never infer PASS from expected results.

## Repository Guard

Verify:

- `$1` is a positive integer.
- Current branch matches `<prefix>/$1-<slug>`.
- Current branch is not main or master.
- No unresolved Git conflicts.
- No merge, rebase, cherry-pick or revert in progress.
- Existing staged files are identified.
- Existing staged content is not changed without authorization.

Return REPOSITORY_PASS only when verified.

Otherwise return REPOSITORY_BLOCKED.

## Context Cleanup Guard

Only `.workflow/issues/$1.json` may be deleted.

Verify:

- Exact expected path.
- File belongs to the requested Issue.
- File is untracked.
- File is regular and not a symlink.
- No other files will be affected.

If absent, continue without deletion.

If validation fails, return CONTEXT_BLOCKED.

## Staging Guard

Require:

- Explicit user selection of exact files.
- Actual staged file list matches approval.
- Staged content belongs to the Issue.
- No unrelated or unauthorized changes.
- `git diff --cached --check` passes.
- Actual staged diff reviewed.

Return STAGING_PASS only after verification.

Otherwise return STAGING_BLOCKED.

## Commit Verification Guard

Before commit, record:

- HEAD_BEFORE.
- Approved staged file list.
- Approved commit message.
- Explicit user confirmation.

Execute `git commit` using Bash.

Require:

- Real exit code 0.
- Valid HEAD_AFTER.
- HEAD_AFTER differs from HEAD_BEFORE.
- HEAD_AFTER parent equals HEAD_BEFORE.
- Actual commit message matches approval.
- Actual committed files and content match
  the approved staged changes.

Verify using actual Git commands.

Never declare success based only on staging.

Return COMMIT_VERIFIED only when every
condition has passed.

If the commit execution result is uncertain,
return INCOMPLETE.

Never retry git commit automatically.

## Failure Policy

On failure:

- Stop the workflow.
- Preserve user files and staging.
- Report the failed verification.
- Include real Git evidence.
- Identify the minimum corrective action.

Never declare COMMIT_CREATED without
COMMIT_VERIFIED.

Never automatically repeat a completed operation.
