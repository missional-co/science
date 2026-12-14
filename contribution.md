# Contributing a lesson / Eine Lektion beitragen

Science Lab is a small bilingual German/English learning site for school
computers. You can contribute at three levels. Choose the one that matches your
time and comfort; teachers do not need to be programmers.

## Before you start

- Decide the age group, learning goal, and approximate lesson time.
- Write the German and English wording, or say which language needs translation.
- List the scientific facts, units, equations, and likely misconceptions.
- Link every source and say which fact it supports.
- Describe any needed image or diagram, including German and English alt text.
- Read the existing [density lesson brief](./lessons/density.md) as a complete
  example.

## Rules every contribution must follow

Normal contributions must preserve the project rules. A lesson contribution is
not permission to redesign the site.

- Use semantic HTML, vanilla JavaScript, Vite, Sass, and the existing design
  system. Do not add a framework, package, remote asset, service, analytics, or
  optional tracking.
- Reuse the existing Sass tokens, components, navigation, typography, spacing,
  cards, controls, focus styles, reduced-motion behavior, and responsive layout.
  Do not change shared styles, tokens, templates, or navigation merely to make a
  new lesson look different.
- Keep the site bilingual, keyboard-accessible, low-spec friendly, and within
  WCAG 2.2 AA contrast expectations. Use native controls and full-page
  navigation.
- Do not invent scientific facts, lesson copy, sources, licenses, safety advice,
  or image credits. Mark approximate values as approximate.
- Keep changes limited to the agreed lesson and its required manifest, locale,
  navigation, homepage, test, and asset files. Do not reformat unrelated files.
- Use a `task/<kebab-case>` branch created from the latest `origin/main`, use a
  Conventional Commit, and keep the normal Husky hooks enabled.

The repository checks this work with Prettier, ESLint, Stylelint, checkpoint and
dependency validation, tests, and the Vite build. A contribution is not ready
until the relevant checks pass.

### Image and attachment decision gate

An attached image is not automatically approved for use. Before an agent copies
or publishes it, the teacher or rights holder must explicitly answer:

1. Is this image an approved asset, or is it only a visual reference?
2. If it is approved, who created it, where did it come from, and what license
   or permission allows reuse?
3. What exact filename, alt text, credit, and source URL should be recorded?

If the answer is missing, the agent must not add the image to the repository. It
may use the attachment only as inspiration and create a new original diagram or
illustration with code or an image tool. The agent must ask before generating or
adding that replacement too, including the requested style, aspect ratio,
background, text, and intended use.

## Path 1: open a GitHub issue (about 5–15 minutes)

Use this when you have an idea, correction, source, image reference, or question.

1. Create a free account at [GitHub sign up](https://github.com/signup), if needed.
2. Open the [new lesson proposal form](https://github.com/missional-co/science/issues/new?template=new-lesson.yml).
3. Choose the lesson type: concept, guided experiment, interactive simulation,
   quick check, or review sequence.
4. Complete the teacher guide, learning goal, materials, diagrams or image
   direction, German/English content, sources, safety, accessibility, and
   acceptance criteria.
5. Attach a reference image or Markdown file if you have one. Explain whether the
   image may be reused and include its creator or license. An attachment marked
   “inspiration only” will not be copied into the site.
6. Submit the issue. A developer or coding agent must read `AGENTS.md` and can
   ask follow-up questions before building it.

## Path 2: write a Markdown lesson brief (about 20–45 minutes)

Use this when you want to prepare the teaching content without writing code.

1. Open [lessons/density.md](./lessons/density.md) and copy its structure.
2. Create `lessons/<topic>.md`, for example `lessons/sound.md`.
3. Add a short sequence, proposed lesson IDs, goals, explanations, activities,
   bilingual prompts, sources, visual requirements, and acceptance criteria.
4. For images, attach a file or link to a reference. Include alt text, creator,
   license, and URL. Do not assume an Internet image is free to copy.
5. Send the file through a GitHub issue or to a developer. The developer turns
   the brief into HTML, Sass, and JavaScript and verifies the science.

## Path 3: contribute code with a branch and pull request (about 1–3 hours)

Use this when you or a coding agent can edit the repository.

1. Create a [GitHub account](https://github.com/signup).
2. Open the [Science Lab repository](https://github.com/missional-co/science)
   and choose **Fork**. A fork is your personal copy of the project.
3. Clone your fork to your computer. A developer or coding agent can help with
   this step if the words “terminal” and “clone” are unfamiliar.
4. Update your local copy from `origin/main`, then create a branch named
   `task/<kebab-case>`. Never work directly on `main`.
5. Read `AGENTS.md`, `styleguide.md`, `docs/site-contract.md`, the relevant
   template, and the lesson brief. Inspect the existing closest lesson before
   editing.
6. Make only the agreed lesson changes. Reuse the existing design system; do
   not change shared styles, tokens, templates, or navigation to create a custom
   look. Keep images local and approved. Do not add analytics, remote assets,
   packages, or unverified scientific claims.
7. Let the normal Husky hooks run. The pre-commit hook formats and lints staged
   files; the commit-message hook checks Conventional Commits; the pre-push hook
   runs checkpoint and dependency validation, formatting, lint, tests, and the
   build. You can run the commands yourself with:

   ```text
   npm run validate:checkpoint
   npm run validate:dependencies
   npm run format:check
   npm run lint
   npm test
   npm run build
   ```

8. Push the branch to your fork and open a **Pull request** back to
   `missional-co/science`.
9. Explain what changed, list sources, mention image licenses, and include the
   checks you ran. Reviewers may request wording or science corrections. Do not
   merge or push to the main repository unless a maintainer authorizes it.

### Maintainer-only breaking-glass work

Sometimes a maintainer may need to test a deliberate design-system, dependency,
or architecture change. That is an exception, not a contributor shortcut.

- A maintainer must explicitly approve the exception before work starts.
- Use a clearly named `break-glass/<reason>` branch, never `main` and never a
  normal `task/*` branch.
- Write down which rule is being suspended, why it is necessary, affected paths,
  risks, rollback steps, and who approved it.
- Keep the change isolated and temporary. Do not combine it with ordinary lesson
  content, and do not present it as a normal contribution path.
- Run all available checks anyway, label any expected failures, and obtain
  maintainer review before merge. Restore the normal design system before the
  change reaches a release branch unless the project rules are formally updated.

### How AI-assisted development works

You do not need to tell an AI coding agent how to write every line of code. You
give it the teaching plan, the sources, the visual requirements, and a clear
request. The agent reads the repository instructions, changes the files, runs the
checks, and reports what it did. It is an assistant for implementation, not the
authority for science, classroom safety, copyright, or accessibility.

#### A practical teacher-to-agent workflow

1. **Prepare the brief.** Write the learning goal, age group, German and English
   wording, activity steps, expected result, and sources. Use
   [lessons/density.md](./lessons/density.md) as the example structure.
2. **Give the agent the right context.** Tell it which brief to read and whether
   attached images are references or approved assets. Ask it to read `AGENTS.md`,
   `styleguide.md`, the relevant template, and `docs/site-contract.md` when the
   lesson is interactive.
3. **Make a small first request.** For example: “Build Lesson 1 from this brief.
   Keep the page bilingual, use the existing design system, and ask before
   guessing any scientific value.” Small steps are easier to review than one huge
   request.
4. **Let the agent inspect before editing.** It should identify the files it will
   change and explain any assumptions. It should not replace unrelated work or
   add a framework, tracking, remote asset, or unverified claim.
5. **Review the result as a teacher.** Open the page and check the science,
   language, age suitability, interaction flow, keyboard use, image meaning, and
   whether the feedback teaches the intended idea. You do not need to understand
   the code to review these things.
6. **Ask for corrections in plain language.** Say “the iron side should be
   heavier when the volumes match” or “the German wording is too difficult.” The
   agent can make the code change from that classroom feedback.
7. **Ask for evidence before sharing.** The agent should report the changed files,
   sources and licenses used, assumptions, and the results of formatting, lint,
   tests, and build checks.

#### Example request to an AI coding agent

```text
Read AGENTS.md, styleguide.md, docs/site-contract.md, and lessons/sound.md.
Build the proposed sound lesson in the existing bilingual style. Use only the
sources and facts in the brief, ask me before inventing content, and treat the
attached picture as a visual reference unless its license is supplied. Keep the
interaction keyboard-accessible and friendly to low-spec computers. Before
finishing, run the formatting, lint, test, and build checks and summarize every
file you changed.
```

#### What the agent should not decide alone

- whether a scientific statement is correct or safe for students;
- whether a source, photograph, font, or generated image may be reused;
- whether an experiment needs a safety warning or adult supervision;
- whether a simplification changes the intended learning outcome;
- whether a visual, color, animation, or interaction is accessible;
- whether unrelated files or existing teacher work should be changed.

## If Git or coding is unfamiliar: give this file to your agent

You can start without knowing Git, branches, or code. Save or download this
`contribution.md` file into the root of the Science Lab repository, then give
the repository to your coding agent.

1. Download the repository from [GitHub](https://github.com/missional-co/science)
   using **Code → Download ZIP**, or ask a developer to clone it.
2. Unzip it and place `contribution.md` at the top level, next to `AGENTS.md`,
   `package.json`, and `README.md`. Do not rename `AGENTS.md`.
3. Open or import that repository folder in your coding agent. Do not paste only
   one lesson file if the agent needs to update the site; it needs the complete
   repository context.
4. Attach your lesson brief, sources, and any image references. State clearly
   whether each image is approved for reuse or inspiration only.
5. Send this first instruction: “Before editing, read `AGENTS.md`,
   `contribution.md`, `styleguide.md`, and `docs/site-contract.md`. Follow those
   rules exactly. Inspect the repository and list the files you propose to
   change. Do not edit until I approve that list.”
6. Review the proposed files and the finished page as a teacher. Ask the agent
   to run the repository checks and explain any failure before sharing the work.

The agent must stop and ask if `AGENTS.md` is missing, if an image licence is
unclear, or if the request would change shared styles. These instructions are
for normal `task/*` work; only an explicitly approved maintainer may use the
separate `break-glass/<reason>` process above.

### Copy-ready instructions for common agents

Each card is minimized so you can open only the instructions for the tool you
use. The wording is intentionally similar: every agent must follow `AGENTS.md`
and must ask before using an attached image.

<details>
<summary>Claude</summary>

Open the complete Science Lab repository as the project. Add this
`contribution.md` file at the repository root if it is missing. Before any edit,
read `AGENTS.md`, `contribution.md`, `styleguide.md`, and
`docs/site-contract.md`; follow `AGENTS.md` exactly. Inspect first, list proposed
files, and wait for approval. Preserve the existing design system. Treat every
attached image as inspiration unless I explicitly provide reuse permission and
licence details. Create a `task/<kebab-case>` branch, run all required checks,
and report changed files and failures.

</details>

<details>
<summary>ChatGPT / Codex</summary>

Import or open the complete Science Lab repository folder. Add this
`contribution.md` file at the repository root if it is missing. First read
`AGENTS.md`, `contribution.md`, `styleguide.md`, and `docs/site-contract.md`,
then follow `AGENTS.md` exactly. Do not edit until you list the proposed files
and I approve. Do not change shared styles or use an attached image without
explicit permission and licence information. Use a `task/<kebab-case>` branch,
run the repository checks, and summarize the result.

</details>

<details>
<summary>Antigravity</summary>

Open the repository workspace, not a single file. Ensure this `contribution.md`
file is at the repository root. Before planning or editing, read and obey
`AGENTS.md`, then read `contribution.md`, `styleguide.md`, and
`docs/site-contract.md`. Show the proposed files and assumptions first. Ask me
to confirm image rights before adding any attachment; otherwise use it only as
inspiration. Keep normal work on `task/<kebab-case>`, preserve the design
system, and run every required check before reporting completion.

</details>

<details>
<summary>OpenCode</summary>

Open the full Science Lab repository as the working directory and place this
`contribution.md` file at its root. Your first action must be to read
`AGENTS.md`, `contribution.md`, `styleguide.md`, and `docs/site-contract.md` and
follow `AGENTS.md`. Do not edit until you show the planned files and receive
approval. Do not copy attached images without explicit rights information; use
uncleared images only as references for a new approved visual. Use a
`task/<kebab-case>` branch, keep the existing Sass design system, run all checks,
and report any failure.

</details>

GitHub's [Hello World guide](https://docs.github.com/en/get-started/start-your-journey/hello-world)
explains repositories, branches, commits, and pull requests with screenshots.

## Images and diagrams

### Free existing images

Search [Openverse](https://openverse.org/) or [Wikimedia Commons](https://commons.wikimedia.org/)
for reusable work. Check the individual license, creator, attribution rules, and
whether educational or commercial reuse is allowed. Record the original URL and
credit in `credits-assets.json` when the asset is added to the site.

### AI-generated images

Gemini, ChatGPT, and other image tools can make a new illustration. Ask for a
transparent background, no text, no logos, and a simple educational style. Keep
the prompt and the tool name with your contribution. Check the tool's current
terms before publishing: AI output is not automatically public-domain or
license-free. Avoid copyrighted characters, living-artist imitation, and
identifiable people without permission.

Example prompt:

> Create an original classroom science illustration of a hand holding a round
> ball, clean dark line art, transparent background, no text, no logo, readable at
> 180 pixels wide, suitable for a low-spec bilingual school website.

An AI agent must not silently turn an attached image into a site asset. The
teacher must first say whether the attachment is approved for reuse or only
inspiration. If it is inspiration, ask the teacher to approve a new generated or
code-made visual before adding it, then record the prompt, tool, output choice,
alt text, and credit or rights note.

### Code-made diagrams

Simple boxes, arrows, graphs, and particles can be made with semantic HTML, CSS,
SVG, or Canvas. Code-made diagrams are often smaller and easier to animate or
make keyboard-accessible than a bitmap. State in the brief that the visual should
be built with code when that is your preference.

## What a finished contribution should contain

- German and English text, or a clear translation request;
- a focused learning goal and student action;
- checked sources and approximate values labelled as approximate;
- alt text and image credits for every visual;
- a keyboard-accessible interaction and a reduced-motion-friendly experience;
- a short description of the checks run and anything still needing review.
