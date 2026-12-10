# Agent guide

Science Lab is a static, bilingual (German/English) learning site for low-spec school computers. Keep this file short; load detailed guidance only for the task at hand.

## Every task

- Define the complete outcome and affected paths before editing. Start new work on a `task/<kebab-case>` branch created from the latest `origin/main`; preserve existing changes and never edit `main` directly.
- Use semantic HTML, vanilla JavaScript, Vite, Sass, and the existing design system. Do not add a framework, package, remote asset, service, analytics, or optional tracking without approval.
- Keep copy concise and factual. Do not invent lesson content or add filler. Preserve privacy, keyboard access, visible focus, reduced-motion support, and bilingual text.
- Run relevant format, lint, test, and build checks. Report anything not run. Update `.ai/checkpoint.json` for the active branch and task at handoff; use `.ai/task.md` only when a resumable handoff is needed.

## Load for the requested work

- **New lesson:** Read the matching `lessons/<name>.md` brief, [styleguide.md](./styleguide.md), [templates/lesson.html](./templates/lesson.html), and the closest existing stage. Create its HTML page and stage entry, then add it to the stage manifest, `navigation.json`, homepage lesson grid, and Vite inputs. Add focused checks for new behavior. Load Matter.js only when the lesson needs physics; clean up activity resources on page exit and BFCache restoration.
- **Other site page:** Read the matching `pages/<name>.md` brief if supplied, [styleguide.md](./styleguide.md), and [templates/page.html](./templates/page.html). Add the page to Vite inputs and shared navigation where appropriate.
- **Other code change:** Read only relevant source and guidance. `START.md` is a historical bootstrap plan; `.ai/` handoffs may describe older tasks and are not the current request.
