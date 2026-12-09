# START.md - one-time bootstrap prompt (Claude, ChatGPT/Codex, Gemini)

Act as a conservative coding agent working **in this repository**. Read `AGENTS.md` first; if unavailable, request its contents. Do not replace existing work. This document is loaded **once at project setup**, not for each stage.

## Approved architecture

- 100% static Netlify deployment, no production backend. Existing Matter.js is an approved runtime library; only load it on relevant stages.
- Vanilla semantic HTML5 + JavaScript, Vite multipage build, SCSS compiled to CSS; native HTML controls before custom components. Responsive, landscape-optimized tablets/desktops; fully usable portrait/mobile.
- Full-page navigation between explicitly declared lesson states (`stage-01`, etc.). No SPA router. Separate page entry points isolate stage resources; cleanup still handles BFCache. Validate displayed transitions; acknowledge that direct static URLs are accessible.
- Bilingual German/English explanations via `<details>` and `<summary>` and appropriate `lang` attributes; no JavaScript for accordion behavior.
- Tokens sourced from `src/styles/tokens/_colors.scss` and other Sass partials; expose semantic CSS custom properties and system/light/dark modes. BEM for CSS classes; kebab-case for filenames/paths/IDs; normal JS camelCase.
- Older school browsers are in scope, but **minimum versions are not yet specified**. First inventory devices/browsers; use progressive enhancement and lightweight fallbacks. Request approval before a legacy plugin or polyfill. Never silently drop support.
- Privacy-first: analytics and external embeds OFF. When an approved optional service requires consent, use an accessible, equally clear Accept/Reject/Preferences interface, block it before consent, permit later withdrawal, and record only necessary preference data. Prepare privacy/cookie documentation for human legal review, not a claim of automatic GDPR compliance.
- Automatically generate static `/credits.html` during build from installed direct/transitive npm dependencies, including Matter.js, plus a small manual asset-credit manifest when needed. Show runtime versus dev dependencies, package/version/homepage/license, include required license notices, and fail/flag unknown licenses. Prefer built-in Node.js libraries; no browser-side license scanner.

## Two reviewed reference projects (apply selectively; do not load their full repositories)

1. Paul Duvall, AI Development Best Practices: https://github.com/PaulDuvall/ai-development-patterns/blob/main/docs/ai-development-best-practices.md . Apply versioned codified rules, small spec-first/test-first tasks, bounded file scope, explicit checkpoints, CI verification and human review. Avoid unnecessary parallel agents and duplicated governance files.
2. GoogleChrome, Modern Web Guidance: https://github.com/googlechrome/modern-web-guidance . Prefer accessible native platform features, performance and browser-compatibility checks, measured fallbacks instead of JS-heavy widgets. Consult **only relevant guides when a UI/API question arises**, not the entire guidance collection. Do not install its CLI without approval.

## Build incrementally; one phase at a time

**Phase 0 - Audit and plan:** Inspect the existing tree, package manifest/lockfile and relevant source files only. Identify existing assets and stages; do not invent educational content. Record a short browser-support question if versions are unknown, an approved-dependency list, a minimal file tree, proposed atomic tasks, and a compact `.ai/checkpoint.json`. Preserve existing projects.

**Phase 1 - Minimum runnable foundation:** Create only essential Vite multipage setup, shared Sass tokens/themes, semantic shell, a sample stage shell (not invented subject matter), and baseline Netlify configuration. Ensure basic responsive behavior and optional dark mode. No analytics or consent banner unless a consent-requiring service is enabled.

**Phase 2 - Stage contract:** Implement a small manifest with valid transitions, one independent HTML entry per actual stage, stage-scoped JS and Matter.js lifecycle where relevant, explicit cleanup plus BFCache restore, and tests for transitions/cleanup. Do not eagerly import every stage.

**Phase 3 - Quality controls:** Add only needed ESLint/Stylelint (including BEM/class naming patterns)/Prettier, Conventional Commits via Commitlint + Husky + lint-staged, and CI equivalents. Add a minimal scope check where feasible. Ask before adding an extra plugin or parser. Keep tests focused; avoid complex test frameworks unless approved.

**Phase 4 - Credits and consent:** Implement build-generated credits and license notices, with unknown-license verification. Prepare optional consent mechanisms but keep unapproved analytics disabled. Add human-reviewable privacy/cookie text and asset credits.

**Phase 5 - Deploy and document:** Create concise `README.md` (setup, commands), `docs/howto-add-stage.md`, `docs/howto-deploy-netlify.md`, and `netlify.toml`. Use hashed immutable assets and revalidated HTML; verify any caching/security headers with the actual build, particularly if legacy scripts are injected. Confirm accessibility, performance, repeated navigation, and the agreed older-browser test matrix.

## Working method and stopping condition

At each invocation: choose **one small, verifiable atomic task** from the next unfinished phase; state affected paths and acceptance tests; implement only that task; run available checks; update `.ai/checkpoint.json`; report (1) changed files, (2) checks run/results, (3) next entry point, (4) approvals/blockers. Do not generate a large starter scaffold, extra agent roles, or documentation merely because they might someday be useful. Ask only for a blocking decision (for example, actual minimum browser versions or permission to add a dependency). **Begin Phase 0 now and stop at its checkpoint.**
