# TASK.md - reusable single-task agent prompt

Paste this with the blanks filled in (or ask the agent to take the `next-entry-point` from `.ai/checkpoint.json`). Works with Claude, ChatGPT/Codex, Gemini, and local agents that can edit files.

**Task ID:** `<short-kebab-case-id>`
**Active stage:** `<stage-01 | stage-02 | core | tooling>`
**Goal:** `<one observable result>`
**Allowed paths:** `<exact files or directory glob; include tests/checkpoint>`
**Acceptance:** `<1-3 checks or visible outcomes>`

Read `AGENTS.md` and `.ai/checkpoint.json` first, then only files required for this task. If the task conflicts with the checkpoint, a source file, or an approval rule, explain the conflict and stop. Do not edit adjacent lesson stages or install anything without approval.

Give a plan of at most three sentences, write/update the smallest appropriate tests, make the minimal patch, then run relevant validation. Do not recite whole files or paste large diffs; refer to file paths. Update the compact JSON checkpoint after the task. Reply in no more than 120 words with changed paths, pass/fail/not-run checks, next entry point and any required approval.

**If fields are blank:** select just one next atomic task from the checkpoint and propose its allowed paths before editing. Never implement an entire phase automatically.
