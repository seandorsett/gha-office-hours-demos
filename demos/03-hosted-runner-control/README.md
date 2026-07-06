# Topic 3 — Control over hosted runners ✅ before / ⚠️ after

**What changed (June 2026):** admins get finer-grained control over how
GitHub-hosted runners are selected — including the ability to **disable the
standard default labels** (like `ubuntu-latest`) so workflows must opt in to an
approved runner group / size.

## Before → After

| | File | State |
|---|------|-------|
| Before | [`03-hosted-runner-before.yml`](../../.github/workflows/03-hosted-runner-before.yml) | `runs-on: ubuntu-latest` — ungoverned default pool. ✅ Runnable. |
| After | [`03-hosted-runner-after.yml`](../../.github/workflows/03-hosted-runner-after.yml) | Explicit, approved runner selection. ⚠️ Illustrative — needs org admin to define groups and disable defaults. |

## Why it matters

When every workflow must name an **approved** runner, platform teams control
spend, steer heavy jobs to larger runners, and avoid surprise consumption on
default pools.

## Admin steps (preview)

Org / Enterprise → **Settings → Actions → Runners** → disable default labels,
then define runner groups. Changelog:
<https://github.blog/changelog/2026-06-25-more-control-over-your-github-hosted-runners>

## Action for DXC

Inventory which repos are riding default labels today — that's a quick, useful
first step before turning defaults off.
