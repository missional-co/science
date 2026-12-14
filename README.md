# Science Lab

Static bilingual German/English learning site for low-spec school computers.

Interface rules are maintained in [styleguide.md](./styleguide.md). `AGENTS.md` points agents to that single style source.

## Teacher guide: propose a new topic or lesson

You do not need to know Git, programming, or AI-assisted development to propose a
lesson. A lesson brief is a clear teaching plan that a developer or coding agent
can turn into a page. You can send the brief as a file, an email attachment, or
plain text.

### The simple process

1. **Choose the learning goal.** Write what students should understand or be able
   to do by the end. Keep one short lesson focused on one main idea.
2. **Describe the lesson sequence.** Say what students see first, what they do,
   what feedback they receive, and what they should remember. If a topic needs
   several lessons, give each one a proposed ID such as `density-01`.
3. **Add accurate content.** Include definitions, units, equations, example
   values, age group, language requirements, and anything that must not be
   simplified. Mark estimates as approximate.
4. **Give trustworthy sources.** Add links to textbooks, museums, universities,
   government education pages, or primary research. Include the exact fact each
   source supports. A developer will verify the values before publishing.
5. **Describe or attach visuals.** You may attach an image, provide a link, or
   describe the illustration you want. Include useful alt text and say whether it
   is a reference image or an asset that may be used in the site.
6. **Hand it to a developer or coding agent.** They will inspect the brief, build
   the page, connect navigation and search, test it, and show you a preview. Ask
   questions when the science or classroom intent is unclear; do not silently
   invent missing lesson content.

### Use the density brief as the model

Read [lessons/density.md](./lessons/density.md). It was used to build
`density-01`, `density-02`, and `density-03`. Notice that it includes:

- a short lesson sequence and proposed lesson IDs;
- scientific accuracy notes, units, approximate values, and a ratio check;
- a goal, explanation, activity, student takeaway, and bilingual labels for each
  lesson;
- interaction details, such as what students drag, what the balance should show,
  and what feedback should say;
- sources to verify and acceptance criteria for the finished page.

This level of detail is helpful, but it does not need to be written in technical
language. A teacher can describe the classroom experience in ordinary words. A
developer translates that description into semantic HTML, Sass, and vanilla
JavaScript while preserving the intended science.

### Copy-and-fill lesson brief

```md
# Topic name / Deutscher Themenname

## Audience and lesson goal

- Age or class:
- Students should understand or do:
- Previous knowledge:
- Estimated time:

## Lesson sequence

- Proposed IDs: `topic-01`, `topic-02`
- Lesson 1: what students see, do, and learn.
- Lesson 2: what changes or builds on Lesson 1.

## Scientific content

- Definitions:
- Units and equations:
- Example values:
- Important limits or common misconceptions:

## Activity and feedback

- Student action: click, drag, type, compare, or predict.
- Expected result:
- Feedback in German and English:
- Keyboard or non-drag alternative:

## Sources

- [Source title](https://example.org): fact or value supported by this source.

## Visuals

- Needed image or diagram:
- Where it appears:
- Alt text in German and English:
- Attached file or reference link:
- License, creator, or permission information:
```

### Images and diagrams

There are three good options. Tell the developer which option you prefer:

1. **Use a free existing image.** Search [Openverse](https://openverse.org/),
   [Wikimedia Commons](https://commons.wikimedia.org/), or another source whose
   license permits the intended use. Give the original URL, creator, license, and
   download date. The developer saves a local copy and records the credit in
   `credits-assets.json`; the site should not depend on a remote image staying
   online.
2. **Generate an original illustration.** Gemini, ChatGPT, and similar tools can
   create a simple classroom illustration. Ask for a transparent background, no
   text, no logos, and a clear educational style. For example:

   > Create a simple science-lesson illustration: a clean line drawing of a hand
   > holding a round ball, transparent background, no text, no logo, dark navy
   > outline, suitable for a low-spec school website.

   Save the final file with the brief, record which tool made it, and check the
   tool's current usage and ownership terms before publication. Do not generate
   copyrighted characters, identifiable people without permission, or images that
   imitate a living artist. AI output is not automatically public-domain or
   license-free.

3. **Build the visual with code.** For simple boxes, arrows, particles, graphs,
   and scientific diagrams, HTML/CSS, SVG, or Canvas is often clearer, smaller,
   keyboard-friendly, and easier to animate. Say “code this as a diagram” in the
   brief instead of supplying a bitmap. The developer will choose the most
   accessible low-spec implementation.

For every image, provide short alt text in both languages and explain what the
student is meant to notice. A visual reference is not automatically permission to
copy it; attach it as a style or layout reference unless you have reuse rights.

### If you do not use Git or an AI coding agent

Send the developer these four things:

1. the completed lesson brief;
2. the source links and the facts they support;
3. any attached images, prompts, licenses, and alt text;
4. the intended age group and languages.

The developer can place the files in the repository, implement the page, and
return a preview link or screenshots. You can review the science, wording,
accessibility, and classroom flow without opening a terminal.

### If you work with an AI coding agent

Give the agent a specific request such as:

> Read `AGENTS.md`, `styleguide.md`, and `lessons/density.md`. Build the new
> lesson from the brief, keep German and English together, use the attached image
> only as a reference unless its license is supplied, update navigation and search,
> and run the project's checks. Ask me before guessing any science or licensing
> detail.

The agent should show the changed files, explain assumptions, report checks, and
let a teacher review the result before it is merged or published.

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
