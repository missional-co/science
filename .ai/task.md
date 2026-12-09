# Task handoff

- ID: phase-3-matterjs
- Branch: task/phase-3-matterjs
- Objective: add one low-workload Matter.js gravity-and-collisions simulation to stage 01.
- Allowed files: `stage-01.html`, `src/stages/stage-01/**`, `src/styles/**`, `tests/**`, `package.json`, lockfile, `.ai/**`.
- Acceptance: native start/pause/reset/gravity controls; responsive canvas; one engine/render loop; cleanup and BFCache remount; focused tests and all quality gates pass.
- Constraints: Matter.js only in the stage-01 entry; no unrelated packages, stages, frameworks, analytics, or external resources.
- Done: Phase 2 is complete and committed; added approved Matter.js only to stage 01; implemented responsive gravity/collision canvas, native controls, visibility suspension, one runner/render loop, cleanup, and BFCache-safe remount; added acceptance tests.
- Checks: browser controls and back-navigation manually verified; simulation/lifecycle tests, dependency/checkpoint validation, formatting, JS/Sass lint, and production build passed.
- Remaining: commit Phase 3; Phase 4 can add privacy/legal information and automatic credits without changing the simulation.
- Next exact action: commit the verified Phase 3 implementation, then create `task/phase-4-privacy-credits` from this commit.
