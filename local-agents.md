# local-agents.md - Ollama and portable Git handoffs

Read only at **first setup**, branch handoff, or if Git workflow is unclear. `AGENTS.md` governs **all** offline/online agents; do not load this file on every task. A chat-only model cannot edit or commit: use a coding agent with filesystem and Git tools.

## M5 Pro, 48 GB unified memory

Recommended Ollama model: `qwen3.6:35b-a3b-coding` (~23-24 GB). Lighter: `qwen3-coder:30b` (~19 GB); `devstral-small-2:24b` (~15 GB). Download with internet access, then run locally using your chosen coding agent:

```sh
ollama pull qwen3.6:35b-a3b-coding
ollama launch opencode --model qwen3.6:35b-a3b-coding
```

OpenCode is an optional **developer tool**, not a website dependency; install/authorize separately. Other compatible clients may connect to Ollama. Start around **64K context**, or 32K if memory is tight; check `ollama ps`. Do not launch parallel large models. Disable cloud fallback/web access unless approved. Offline builds may lack npm packages; report checks as **not run**, never passed.

## Same workflow for local and cloud agents

1. Start the session: **"Read AGENTS.md and the requested brief in lessons/ or pages/. Follow their linked template and style guide, then implement the complete task."** Read `.ai/` only to resume an interrupted task.
2. Before editing, run `git status --short` and `git branch --show-current`. Fetch the latest `main` and create a new `task/<task-id>` branch for new work. Preserve dirty work; never reset or touch `main` directly.
3. Read only source files relevant to the brief, define the outcome and checks, and implement it. No unapproved packages or services. Run applicable format, lint, tests and build.
4. **Before stopping**, update `.ai/checkpoint.json` for the active branch and task. Use `.ai/task.md` only when a resumable handoff is needed. Do not paste chat history, hidden reasoning, secrets, or student data.
5. Commit scoped changes and the checkpoint on the task branch using Conventional Commits (`feat(stage-01): implement reset`). If hooks fail, do not bypass. Never mark failed checks as passed.
6. Report branch, `git rev-parse --short HEAD`, tests, blocker, and next step in <=100 words. Push only if the user authorized a remote push. **Offline commits remain local** until pushed; do not claim they are on GitHub. Never merge, rebase or force-push without approval.

## Agent-created `.ai/task.md` (max 150 words)

```md
# Task handoff
- ID: stage-01-reset
- Branch: task/stage-01-reset
- Stage: stage-01
- Goal: restart the Matter.js simulation safely
- Allowed files: src/stages/stage-01/*, tests/*, .ai/*
- Status: in-progress
- Done: reset handler added
- Checks: lint passed; browser tests not run (offline)
- Remaining: BFCache cleanup test
- Next: inspect stage reset module; run targeted tests
- Blockers/approvals: none
```

Use the handoff file only for interrupted work. Git holds code history; do not create session logs. Do not commit `node_modules/`, `dist/`, Ollama models or credentials. On another machine or model: fetch the authorized branch if available, verify `git status` and `git log -1 --oneline`, then read `AGENTS.md`, the requested brief, and any handoff needed to resume it. Do not rerun `START.md` after bootstrap.
