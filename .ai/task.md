# Task handoff

- ID: phase-2-stage-contract
- Branch: task/phase-2-stage-contract
- Objective: define the static stage contract and lifecycle-safe independent stage entry.
- Allowed files: `index.html`, `stage-01.html`, `src/stages/**`, `src/scripts/**`, `src/styles/**`, `scripts/**`, `package.json`, `.ai/**`.
- Acceptance: explicit stage IDs/transitions; separate stage HTML and entry module; mount/dispose cleanup; BFCache remount; focused tests and build pass.
- Constraints: no Matter.js or simulation code in Phase 2; no SPA router; full-page stage navigation; approved dependencies only.
- Done: Phase 1 is merged in `main`; added the stage manifest, independent `stage-01.html` entry, lifecycle module, BFCache-safe mount/dispose behavior, homepage navigation, and focused tests.
- Checks: stage contract/lifecycle tests, dependency/checkpoint validation, formatting, JS/Sass lint, and multipage production build passed.
- Remaining: Phase 3 will add one Matter.js simulation to the active stage only.
- Next exact action: create `task/phase-3-matterjs` from this commit and write simulation lifecycle tests before implementation.
