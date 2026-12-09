# Task handoff

- ID: phase-1-foundation-implementation
- Branch: task/phase-1-foundation-implementation
- Objective: create the minimal static Vite/Sass website foundation and Git automation.
- Allowed files: `package.json`, lockfile, `index.html`, `src/**`, `public/**`, `netlify.toml`, `.github/**`, `.husky/**`, config files, scripts, `.ai/**`.
- Acceptance: reproducible install/build; accessible bilingual homepage with themes and responsive Sass; staged-file hooks and CI checks; static Netlify output/caching configuration.
- Constraints: approved dependencies only; no Matter.js or lesson simulations; no analytics, remote fonts, CDNs, polyfills, or unapproved services.
- Done: verified Phase 0 complete; rebased onto updated `main`; installed exact approved dependencies; added Vite/Sass homepage, theme tokens, Netlify headers, hooks, CI, and validation scripts.
- Decisions: documented baseline as Chrome/Edge 96+, Firefox 91 ESR+, Safari 15.4+; IE is unsupported; graceful degradation is preferred and no polyfills are included.
- Modified: `package.json`, `package-lock.json`, `index.html`, `src/**`, `netlify.toml`, `.github/**`, `.husky/**`, lint/format configs, validation scripts, `.gitignore`, `.ai/**`.
- Checks: format, checkpoint, dependency, JS/Sass lint, focused tests, production build, hook syntax, and valid/invalid commit messages passed.
- Completed: committed the verified Phase 1 foundation as `c954d11`.
- Remaining: Phase 2 must define the stage contract and lifecycle tests.
- Next exact action: create a Phase 2 task branch and implement explicit stage IDs, valid transitions, and cleanup/BFCache tests.
