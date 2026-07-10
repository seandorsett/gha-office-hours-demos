# Topic 1 — Parallel steps ✅ runnable

**What changed (June 2026):** steps can now run **concurrently inside a single
job** — no extra jobs, no extra runners, no re-checkout. New step keywords:

- `background: true` — start the step and immediately continue.
- `wait` / `wait-all` — pause until named / all background steps finish.
- `cancel` — gracefully stop a background step you no longer need.
- `parallel:` — sugar that runs a group of steps concurrently, then continues.

## Before → After

| | File | Behaviour |
|---|------|-----------|
| Before | [`01-parallel-before.yml`](../../.github/workflows/01-parallel-before.yml) | lint → test → build → package, strictly sequential. Job time ≈ **sum** (~36s). |
| After | [`01-parallel-after.yml`](../../.github/workflows/01-parallel-after.yml) | lint + test + build run together via **explicit** `background`/`wait-all`, then package. Job time ≈ **slowest** (~18s). |
| After v2 | [`01-parallel-after-sugar.yml`](../../.github/workflows/01-parallel-after-sugar.yml) | Showcases the **`parallel:`** group sugar — "run this group concurrently, then continue." Runs the desugared `background` + implicit `wait` body so it executes green today. Job time ≈ **slowest** (~18s). |

## Run it

```bash
gh workflow run "01 · Parallel Steps — BEFORE (sequential)"
gh workflow run "01 · Parallel Steps — AFTER (parallel)"
gh workflow run "01 · Parallel Steps — AFTER v2 (parallel: sugar)"
```

Compare the total duration on the two runs in the **Actions** tab.

## `parallel:` sugar — the `AFTER v2` file

The concise `parallel:` keyword lets you wrap a **group** of steps; Actions
turns each into a background step and inserts an implicit `wait` after the
group — the "run this group concurrently, then continue" pattern in one block:

```yaml
- name: Build everything in parallel
  parallel:
    - name: Lint
      run: node tasks.js lint 8
    - name: Test
      run: node tasks.js test 10
    - name: Build
      run: node tasks.js build 12
- name: Package
  run: node tasks.js package 6
```

> **Heads-up:** the one-line `parallel:` keyword is still rolling out and
> isn't accepted by every hosted-runner parser yet (a dispatch can return
> HTTP 422). So [`01-parallel-after-sugar.yml`](../../.github/workflows/01-parallel-after-sugar.yml)
> runs exactly what `parallel:` **desugars to** — `background` steps plus an
> implicit `wait` — which is live today and executes green. Swap in the block
> above once `parallel:` is enabled on your runner.

## Talking point

Only parallelize genuinely **independent** work. Steps that share the working
directory or depend on each other's output should stay ordered (that's what the
`wait` after the parallel group is for).
