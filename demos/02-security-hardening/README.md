# Topic 2 — Security hardening ✅ / ⚠️

Two related changes, both about reducing supply-chain / CI-CD risk.

## Part A — Safer `pull_request_target` defaults

`pull_request_target` runs with the **base repo's** `GITHUB_TOKEN` and secrets.
If you also check out the **PR head** (untrusted fork code) and build it, an
attacker's PR can exfiltrate your secrets. This is one of the most misused
triggers in Actions.

| | File | Point |
|---|------|-------|
| Before | [`02-security-before.yml`](../../.github/workflows/02-security-before.yml) | The risky pattern (checkout PR head + secrets). ⚠️ The dangerous trigger is **commented out** so this public repo can't be exploited. |
| After | [`02-security-after.yml`](../../.github/workflows/02-security-after.yml) | Least-privilege token; validate untrusted code with `pull_request` (**no secrets**); keep `pull_request_target` for trusted, non-code tasks only. |

Rule of thumb:

- **Untrusted code** → build under `pull_request` (read-only token, no secrets).
- **Secrets needed** → only under `pull_request_target`, and **never** check out
  or execute the PR head.

## Part B — Workflow execution protections (allow-list) ⚠️ admin config

[`02-security-exec-protections.yml`](../../.github/workflows/02-security-exec-protections.yml)
is illustrative. This guardrail is configured by **admins** (enterprise / org /
repo, public preview) — an allow-list controlling **who** and **what** can
trigger workflows. There's no workflow keyword; it lives in **Settings → Actions**.

## Run it

```bash
gh workflow run "02 · Security — AFTER (safe defaults)"
```

## Action for DXC

Audit every workflow using `pull_request_target`; confirm none check out and
execute untrusted head refs while secrets are in scope.
