# Topic 5 — Self-hosted runner min version ✅ audit / ⚠️ runner jobs

**What changed (June 2026):** GitHub is **resuming enforcement of a minimum
runner-agent version** on github.com and GitHub Enterprise Cloud with Data
Residency. Runners below the minimum **stop picking up jobs** after the deadline.
This is the only topic with a hard deadline — pure housekeeping, but time-sensitive.

## Before → After

| | File | State |
|---|------|-------|
| Before | [`05-selfhosted-before.yml`](../../.github/workflows/05-selfhosted-before.yml) | Self-hosted job, no version tracking, no auto-update. ⚠️ Illustrative — needs self-hosted runners. |
| After | [`05-selfhosted-after.yml`](../../.github/workflows/05-selfhosted-after.yml) | Weekly **version audit** + guidance to enable auto-update. ✅ Audit job runs on `ubuntu-latest`. |

The audit calls [`scripts/inventory-runners.sh`](../../scripts/inventory-runners.sh),
which lists org self-hosted runners so you can catch stragglers. It's best-effort:
on a personal repo (no org runners) it reports none and stays green. Point
`GH_ORG` at your org and use a token with `admin:org` for real data.

## Run it

```bash
gh workflow run "05 · Self-hosted Min Version — AFTER (audit, runnable)"
```

## Checklist for DXC

1. **Inventory** all self-hosted runners across the org.
2. **Upgrade** runners to a supported version before the deadline.
3. **Enable auto-update** so this doesn't recur each enforcement cycle.

Changelog:
<https://github.blog/changelog/2026-06-12-github-actions-minimum-version-enforcement-timeline-for-self-hosted-runners>
