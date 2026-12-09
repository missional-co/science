# AGENTS.md - small, always-on agent contract

Project: a bilingual (de/en), static Netlify educational site for low-spec school computers. Use semantic HTML, vanilla JavaScript, Vite, Sass, CSS variables, BEM, and Matter.js **only on stages that need physics**. No server, framework, or runtime dependency by default.

## Non-negotiable rules

1. **Token discipline:** Read this file, the active task, `.ai/task.md` and `.ai/checkpoint.json` (when present), and only relevant source files. Never dump or reread the entire repo, dependency trees, or upstream guides. Keep final task reports under 120 words.
2. **Approval gate:** No new packages, plugins, polyfills, APIs, remote fonts, third-party scripts, services, or analytics without explicit approval. Approved baseline: existing `matter-js`; build/quality tools `vite`, `sass`, `eslint`, `stylelint`, `prettier`, `@commitlint/cli`, `@commitlint/config-conventional`, `husky`, `lint-staged`. Reuse native browser controls; do not write custom date pickers or add tiny utility packages.
3. **Naming:** kebab-case for paths, file basenames, HTML IDs, custom properties, and non-BEM classes. CSS component classes follow `.block__element--modifier`; use flat selectors. Use idiomatic `camelCase` for JavaScript identifiers (hyphens are invalid there). Keep tool-mandated filenames intact.
4. **Stages:** Explicit stage IDs and allowed transitions. Each lesson stage has a separate HTML page and an entry module; ordinary navigation is a full-page load, not a SPA. Only the active stage loads its simulation. On `pagehide`, stop loops/timers/listeners/observers/workers, clear Matter.js resources, and detach DOM/canvas; on BFCache restore (`pageshow.persisted`), remount safely. Never claim to force garbage collection. Direct URLs cannot be secured by a static client-side state machine.
5. **UI:** Sass source, shared `_colors.scss` and theme tokens, CSS custom properties, light/dark/system modes, landscape-friendly but portrait-usable layout; native `<details>`/`<summary>` for German/English explanations; keyboard, touch, reduced-motion and WCAG 2.2 AA checks.
6. **Security/privacy:** Safe DOM construction (`textContent`, DOM APIs); avoid untrusted `innerHTML`, `eval`, and unnecessary storage. No non-essential cookies, analytics, or third-party requests before affirmative consent. Keep optional analytics disabled until the service and legal basis are approved. Privacy text needs human/legal review.
7. **Scope and quality:** Change only task-approved paths. Write/update focused tests first; run available lint, tests and build. Conventional Commits; hooks plus CI. Do not claim a check passed if not run. If blocked by a requirement or missing approval, stop and say exactly why.
8. **Branch and handoff:** Never work directly on `main`. Use one `task/<kebab-case-id>` Git branch per task, preserve existing changes, and make small Conventional Commits. On completion, interruption, or context limit, update `.ai/checkpoint.json` (structured state) and `.ai/task.md` (brief resumable context) and commit them on the task branch. Never force-push, merge, delete branches, or bypass hooks. Push only with authorization; offline commits remain local. See `local-agents.md` at first setup or when resuming/handoffing; do not reread it unnecessarily.
9. **Content restraint:** Do not add AI-generated filler, marketing slogans, unnecessary explanations, or invented educational copy. Use only text requested by the user or required by the acceptance criteria; keep interface copy concise and neutral. If content is unspecified, leave it out or use a short neutral placeholder.
10. **Navigation and icons:** Generate page navigation from `navigation.json` through the shared navigation module on every page. Use the locally approved Font Awesome MIT package for menu icons; do not add remote icon fonts, new icon artwork, or page-specific navigation lists.

## Design system and UI

Use the existing Sass/BEM design system. Never install Bootstrap, Material UI, Tailwind or another UI framework without explicit approval.

Use a clean, Material-inspired appearance built with native HTML and CSS.

Default color tokens:

- Light: background `#f8fafc`, surface `#ffffff`, text `#10243a`, primary `#0f766e`.
- Dark: background `#0b1220`, surface `#132238`, text `#eff6ff`, primary `#5eead4`.

Centralize colors in Sass tokens and expose semantic CSS custom properties. Never scatter hardcoded colors across components. Define spacing, typography, border radius and interactive states consistently.

Support `prefers-color-scheme`, accessible theme switching, keyboard focus, WCAG 2.2 AA contrast and reduced motion.

Reuse existing components and browser-native controls. Do not rebuild controls already provided by HTML. Keep graphics lightweight and responsive, with landscape tablets prioritized.

If Phase 1 already created a coherent design system, preserve it and fill only missing requirements.
