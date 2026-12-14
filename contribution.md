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

## Path 1: open a GitHub issue (about 5–15 minutes)

Use this when you have an idea, correction, source, image reference, or question.

1. Create a free account at [GitHub sign up](https://github.com/signup), if needed.
2. Open the [new issue form](https://github.com/missional-co/science/issues/new).
3. Give the issue a useful title, such as `Lesson idea: sound and vibration`.
4. Describe the age group, learning goal, classroom activity, German/English
   wording, and sources.
5. Attach a reference image or Markdown file if you have one. Explain whether the
   image may be reused and include its creator or license.
6. Submit the issue. A developer can ask follow-up questions before building it.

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
4. Read `AGENTS.md`, `styleguide.md`, the relevant template, and the lesson brief.
5. Create a new branch, make the lesson changes, and keep images local to the
   project. Do not add analytics, remote assets, or unverified scientific claims.
6. Run `npm run format:check`, `npm run lint`, `npm test`, and `npm run build`.
7. Push the branch to your fork and open a **Pull request** back to
   `missional-co/science`.
8. Explain what changed, list sources, mention image licenses, and include the
   checks you ran. Reviewers may request wording or science corrections.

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
