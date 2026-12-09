# Task handoff

- ID: phase-4-privacy-credits
- Branch: task/phase-4-privacy-credits
- Objective: add privacy/legal information, empty-by-default consent architecture, and deterministic automatic credits.
- Allowed files: `index.html`, `stage-01.html`, `privacy.html`, `legal-notice.html`, `credits-assets.json`, `src/privacy/**`, `scripts/generate-credits.mjs`, `scripts/**`, `package.json`, lockfile, `tests/**`, `.ai/**`.
- Acceptance: no optional services or banner by default; accessible bilingual legal links/pages; consent tests; generated credits include production/dev packages and Matter.js license; build/tests/hooks pass.
- Constraints: no analytics, tracking, external resources, consent library, legal compliance claim, or unrelated simulation changes.
- Done: Phase 3 is complete and committed; added bilingual privacy/legal pages and footer links, empty-by-default consent manager, manual asset attribution manifest, lockfile/metadata-based credits generation, Matter.js MIT notice, README workflow, and acceptance tests.
- Checks: privacy/credits, stage/lifecycle, dependency/checkpoint tests, formatting, JS/Sass lint, and production build passed; generated `dist/credits.html` contains 1 production and 190 development packages.
- Legal review: replace owner/hosting placeholders and review deployment-specific GDPR/TDDDG details before publication.
- Follow-up: removed the homepage eyebrow text requested after Phase 4 completion.
- Follow-up: changed the homepage heading to the untranslated word “Discover”.
- Follow-up: removed the German and English introductory lead paragraphs.
- Follow-up: added an AGENTS.md content-restraint rule against AI-generated filler and over-explanation.
- Follow-up: added moon/sun emojis to the theme toggle labels.
- Follow-up: renamed the first stage display to Gravity and added concise bilingual introduction copy.
- Follow-up: combined Gravity reset and start into one button; Pause remains separate.
- Follow-up: made the theme toggle emoji-only with accessible mode labels.
- Next exact action: Phase 5 deployment documentation and final release checks; do not add more consent services without approval.
