# Science Lab

Static bilingual German/English learning site for low-spec school computers.

Interface rules are maintained in [styleguide.md](./styleguide.md). `AGENTS.md` points agents to that single style source.

## Add a lesson or page

Write a short task brief in `lessons/` or `pages/`, starting from the corresponding `_brief.md`. Ask a coding agent to implement that file. The agent reads `AGENTS.md`, the relevant HTML template in `templates/`, and the style guide only when needed. For interactive lessons it also reads `docs/site-contract.md`. It creates the page and updates the stage manifest, navigation, homepage lesson card, and Vite inputs as applicable. The brief needs the desired result and supplied content, not copied rules.

Templates are source patterns, not published routes. The existing [Gravity page](./stage-01.html) is the implemented lesson example. `START.md` records the original bootstrap plan and is not part of the new lesson workflow.

Codex and Claude Code can use `AGENTS.md`; `GEMINI.md` imports it for Gemini CLI, so the project rules have one source.

## Commands

- `npm run dev` starts local development.
- `npm run build` builds the site and generates `dist/credits.html`.
- `npm test` runs checkpoint, dependency, stage, privacy, and credits checks.

## Privacy and consent

`src/privacy/consent.js` contains an empty `optionalServices` registry, so no banner or storage is used today. To add a service, register an object with an `id`, label, purpose description, provider, `load()` and `stop()` functions, then mount the manager on an appropriate page. Keep services disabled by default, provide equal Accept/Reject/Preferences choices, and test withdrawal. Remove a service by deleting its registry entry and its loader.

No analytics or optional tracking is enabled. The privacy and legal pages contain placeholders requiring human/legal review, including deployment-specific GDPR and Germany-specific TDDDG assessment; this project makes no legal-compliance claim.

## Credits

`npm run build` reads `package-lock.json` and installed package metadata, then writes the static `dist/credits.html` page. Add non-npm fonts, illustrations, icons, or other assets to `credits-assets.json` with verified name, creator, license, and URL. Missing production license metadata blocks generation; missing optional metadata is flagged for review.
