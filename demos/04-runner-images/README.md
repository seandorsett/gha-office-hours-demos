# Topic 4 — New runner images ✅ before / ⚠️ after

**What changed (June 2026):**

- **RHEL 9 & 10 images** on GitHub-hosted **larger** runners (public preview) —
  enterprise OS parity without standing up self-hosted infrastructure.
- **Build custom images from custom images** — layer a team image on a shared
  hardened base for reuse and easier patching.

## Before → After

| | File | State |
|---|------|-------|
| Before | [`04-runner-images-before.yml`](../../.github/workflows/04-runner-images-before.yml) | `ubuntu-latest` standard image. ✅ Runnable — prints `/etc/os-release`. |
| After | [`04-runner-images-after.yml`](../../.github/workflows/04-runner-images-after.yml) | RHEL larger-runner image. ⚠️ Illustrative — RHEL images need org-configured larger runners. |

## Why it matters

Match the build environment to production and kill "works on the runner, breaks
in prod" drift. A shared, patched base image is also a compliance win — patch
once, inherit everywhere.

## Run it

```bash
gh workflow run "04 · Runner Images — BEFORE (ubuntu-latest)"
```

Changelog:
<https://github.blog/changelog/2026-06-25-red-hat-enterprise-linux-runner-images-are-now-in-public-preview>
