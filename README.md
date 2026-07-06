# GitHub Actions Office Hours — Demos

Hands-on **before / after** demos for the five topics covered in the DXC GitHub
Actions Office Hours (GitHub Changelog, June 2026). Each topic has a "before"
(old pattern) and an "after" (new capability or best practice) so you can show
the difference live.

## The five topics

| # | Topic | Before → After | Runnable? |
|---|-------|----------------|-----------|
| 1 | **Parallel steps** | Sequential steps → `background` / `wait-all` parallel steps | ✅ Fully runnable |
| 2 | **Security hardening** | Risky `pull_request_target` → safe defaults + admin allow-list | ✅ Safe part runnable · ⚠️ allow-list is admin config |
| 3 | **Hosted runner control** | Default labels → governed runner groups | ✅ Before runnable · ⚠️ After needs org admin |
| 4 | **New runner images** | `ubuntu-latest` → RHEL images + custom-from-custom | ✅ Before runnable · ⚠️ RHEL needs larger runners |
| 5 | **Self-hosted min version** | Unmanaged runners → auto-update + version audit | ✅ Audit runnable · ⚠️ Runner jobs need self-hosted |

### Feasibility legend

- ✅ **Runnable** — executes on standard GitHub-hosted runners in this repo.
- ⚠️ **Illustrative** — depends on org/enterprise admin settings or special
  runners (RHEL larger runners, self-hosted, allow-lists). The workflow files
  show the authentic shape and are heavily commented, but won't fully execute on
  a stock public repo.

## Layout

```
app/                       # tiny Node.js app that gives workflows real, timeable work
scripts/                   # helper scripts (self-hosted runner inventory)
demos/<topic>/README.md    # per-topic explanation of the before/after
.github/workflows/         # the before/after workflow files (one pair per topic)
```

Every workflow uses `workflow_dispatch`, so nothing runs until you start it
from the **Actions** tab (or `gh workflow run`). This keeps the illustrative
ones — which reference runners that don't exist here — from queueing forever.

## Quick start

```bash
# Run the app locally
cd app && node --test

# Trigger a demo from the CLI (examples)
gh workflow run "01 · Parallel Steps — BEFORE (sequential)"
gh workflow run "01 · Parallel Steps — AFTER (parallel)"
```

Then open the **Actions** tab and compare the total job time between the
BEFORE and AFTER runs.

## Suggested live flow

1. **Topic 1** — run BEFORE and AFTER, show wall-clock time drop (~36s → ~18s).
2. **Topic 2** — walk the risky vs safe `pull_request_target` files; explain the
   admin allow-list.
3. **Topics 3–5** — read the annotated before/after files; these need org/admin
   settings or special runners, so treat them as patterns to adopt.

See each `demos/<topic>/README.md` for the full explanation.
