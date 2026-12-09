# Task handoff
- ID: phase-1-foundation
- Branch: task/phase-1-foundation
- Objective: create the minimal static Vite/Sass website foundation and Git automation.
- Allowed files: `package.json`, lockfile, `index.html`, `src/**`, `public/**`, `netlify.toml`, `.github/**`, `.husky/**`, config files, scripts, `.ai/**`.
- Acceptance: reproducible install/build; accessible bilingual homepage with themes and responsive Sass; staged-file hooks and CI checks; static Netlify output/caching configuration.
- Constraints: approved dependencies only; no Matter.js or lesson simulations; no analytics, remote fonts, CDNs, polyfills, or unapproved services.
- Done: verified Phase 0 complete; rebased this branch onto updated `main`; confirmed no Node.js/npm/package manager or local build tools are available.
- Blocker: cannot install approved dependencies, generate the lockfile, or run build/lint/hook verification until a Node.js/npm toolchain is available.
- Next exact action: provide Node.js with npm (or an approved equivalent), then inspect versions and install only the approved Phase 1 toolchain.
