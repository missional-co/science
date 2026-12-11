# Style guide

This is the single source for interface and presentation rules. Keep `AGENTS.md`, `START.md`, and task files operational; link here instead of copying style rules.

## Architecture and naming

- Use semantic HTML5, native controls, vanilla JavaScript, Vite multipage builds, and Sass.
- Use kebab-case for paths, filenames, HTML IDs, custom properties, and non-BEM classes.
- Use flat BEM selectors: `.block__element--modifier`.
- Use `camelCase` for JavaScript identifiers.
- Use full-page navigation between stage pages. Do not add an SPA router.
- Load Matter.js only in stages that need physics.

## Visual system

- Use the existing Sass design system and central tokens in `src/styles/tokens/`.
- Expose semantic CSS custom properties; do not scatter component color values.
- Light tokens: background `#f7f5ef`, surface `#fffdf8`, text `#17212b`, primary `#d25b38`, deep accent `#91351f`.
- Dark tokens: background `#17212b`, surface `#22313b`, text `#f6f1e7`, primary `#d25b38`, deep accent `#ffb59f`.
- Support system, light, and dark modes with an accessible override.
- Keep the appearance clean, lightweight, and native; do not add a UI framework.

## Layout and accessibility

- Support desktop, landscape tablets, and portrait mobile.
- Prefer progressive enhancement and documented fallbacks for older school browsers.
- Use native `<details>` and `<summary>` for German/English explanations, with suitable `lang` attributes.
- Support keyboard and touch input, visible focus, reduced motion, and WCAG 2.2 AA contrast.
- Reuse native controls instead of rebuilding browser functionality.
- Keep graphics, scripts, and network requests small.

## Lesson cards

- Present available lessons in a responsive `.lesson-grid`.
- Use one `.lesson-card` per lesson, matching the existing welcome-card surface, border, radius, and spacing.
- Keep each card concise: bilingual lesson label, title, short summary, and one clear link.
- Add future lesson cards without changing the shared card styling.

## Simulation legends

- Place a compact legend below a simulation when objects differ by size, mass, or color.
- Give every object a concise bilingual label and show its relative weight.
- Keep explanatory text explicit about the model conditions, such as a vacuum or no air resistance.

## Experiment controls

- Place a countdown or other run-status message directly beside its Reset or Reset & Start control, so students can see the action and its result together.

## Content

- Keep interface copy concise and neutral.
- Do not add AI-generated filler, marketing slogans, unnecessary explanations, or invented lesson text.
- Use only text requested by the user or required by acceptance criteria. If unspecified, omit it or use a short neutral placeholder.

## Navigation and icons

- Every HTML page imports the shared navigation module.
- The module reads [navigation.json](./navigation.json); add future pages and lesson links there instead of hardcoding page links.
- Use direct Home, Explore, and Others entries. Put lessons under Explore and legal/support pages under Others.
- Use native `<details>` and `<summary>` for navigation submenus; keep them keyboard and touch accessible.
- The menu is a circular control beside the theme control where available. It opens a right-side overlay with keyboard-close support, a backdrop, focusable links, and a high stacking order.
- Use the locally installed Font Awesome Free solid icons `fa-bars` and `fa-xmark`. Preserve its generated license notices.
- Do not add remote icon fonts, new icon artwork, or page-specific navigation lists.
