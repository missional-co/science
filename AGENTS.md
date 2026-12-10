# Agent guide

Science Lab is a static, bilingual (German/English) learning site for low-spec school computers. Keep this file short; load detailed guidance only for the task at hand.

## Every task

- Define the complete outcome and affected paths before editing. Start new work on a `task/<kebab-case>` branch created from the latest `origin/main`; preserve existing changes and never edit `main` directly. Use Conventional Commits and normal hooks; push, merge, or force-push only with authorization.
- Use semantic HTML, vanilla JavaScript, Vite, Sass, and the existing design system. Do not add a framework, package, remote asset, service, analytics, or optional tracking without approval.
- Keep copy concise and factual. Do not invent lesson content or add filler. Preserve privacy, keyboard access, visible focus, reduced-motion support, and bilingual text.
- Run relevant format, lint, test, and build checks. Report anything not run. Update `.ai/checkpoint.json` for the active branch and task at handoff; use `.ai/task.md` only when a resumable handoff is needed.

## Load for the requested work

- **New lesson:** Read the matching `lessons/<name>.md` brief, [styleguide.md](./styleguide.md), [templates/lesson.html](./templates/lesson.html), [docs/site-contract.md](./docs/site-contract.md), and the closest existing stage. Create its HTML page and stage entry, then add it to the stage manifest, `navigation.json`, homepage lesson grid, `lesson-topics.json`, and Vite inputs. Add focused checks for new behavior.
- **Other site page:** Read the matching `pages/<name>.md` brief if supplied, [styleguide.md](./styleguide.md), and [templates/page.html](./templates/page.html). Add the page to Vite inputs and shared navigation where appropriate.
- **Other code change:** Read only relevant source and guidance; use [docs/site-contract.md](./docs/site-contract.md) for stage behavior, browser code, privacy, or external services. `START.md` is a historical bootstrap plan; `.ai/` handoffs may describe older tasks and are not the current request.
