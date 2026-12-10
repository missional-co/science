# Impuls / Momentum

Stage ID: `stage-03`

Goal: Explain `p = m · v` in easy German and English for high school students.

Activity: One page with a formula explanation, a worked example, two accessible sliders, a live calculated result, and one multiple-choice quiz.

Supplied content or sources: [LEIFIphysik: Impuls](https://www.leifiphysik.de/mechanik/impulserhaltung-und-stoesse/grundwissen/impuls-und-impulserhaltungssatz).

Acceptance: Formula and units are correct; changing either slider updates the result; the quiz checks one answer; the page has one JavaScript entry; homepage, shared navigation, stage manifest, and Vite include the lesson; format, lint, test, and build pass.

# Lesson 2 — Momentum / Impuls (p = mv)

Implement Lesson 2 in `missional-co/science` using the current `main` branch as the starting point.

Follow the existing architecture, `AGENTS.md`, `styleguide.md`, design tokens, navigation, lifecycle and test conventions. Work on a task branch and do not rewrite the existing Gravity lesson.

## Navigation and structure

Create three sequential Momentum subpages:

1. **Understanding Momentum / Impuls verstehen**
2. **Wrecking Ball vs. Wall / Abrissbirne gegen Mauer**
3. **Momentum Transfer / Impulsübertragung**

Add only one new entry, `Momentum / Impuls`, under Explore in `navigation.json`, linking to the first Momentum subpage.

Do not expose individual subpages in the global menu.

Provide visible `Back / Zurück` and `Next / Weiter` navigation inside the lesson, with the current step (1/3, 2/3, 3/3). The last page should link back to the first page for repeating the lesson. Follow the stage manifest and full-page navigation conventions. Each subpage must also work when accessed directly.

## Page 1 — Understanding Momentum

Introduce momentum in German and English, using the scientific definition from Wikipedia as the factual reference. Write original, accessible explanations suitable for secondary-school physics.

German:

**Impuls** beschreibt den Bewegungszustand eines Körpers. Er hängt von seiner Masse und seiner Geschwindigkeit ab. Je größer die Masse oder die Geschwindigkeit, desto größer ist der Betrag des Impulses. Der Impuls besitzt außerdem eine Richtung.

English:

**Momentum** describes the motion of an object. It depends on the object's mass and velocity. Increasing either mass or speed increases the magnitude of its momentum. Momentum also has a direction.

Display the formula prominently:

**p = m × v**

- p = Impuls / Momentum
- m = Masse / Mass, in kg
- v = Geschwindigkeit / Velocity, in m/s
- p is measured in kg·m/s.

Add a simple interactive example featuring a moving object with adjustable mass and velocity.

Use two native range inputs, presented with attractive gauge-like indicators and live numeric readouts.

Update the displayed momentum immediately as the learner changes either input. Include negative velocity to demonstrate that momentum can have a direction.

Example: 5 kg × 3 m/s = 15 kg·m/s.

### Mini quiz

Ask: "Ein Körper hat 4 kg Masse und bewegt sich mit 3 m/s. Wie groß ist sein Impuls?" / "An object has a mass of 4 kg and moves at 3 m/s. What is its momentum?"

Provide selectable answers: 7, 12, 16 kg·m/s.

Show green immediately for 12, red for an incorrect selection, with a brief explanation. Allow unlimited changes and retries. No submit button.

## Page 2 — Matter.js: Wrecking Ball vs. Wall

Build a working Matter.js simulation of a heavy wrecking ball swinging on a pendulum into a tower of lightweight blocks.

The ball must be attached to a fixed pivot using `Matter.Constraint`, and the block tower must be physically simulated.

Initial settings:

- Wrecking ball density: `0.05`
- Block density: `0.001`
- Alternative wrecking ball density: `0.0005`

Use a consistent wrecking ball radius, block dimensions and initial release position so the effect of density changes can be observed.

### Interactive controls

Provide compact, visually engaging dials or speedometer-style displays:

- Wrecking ball density
- Release angle
- Gravity
- Current ball speed
- Current ball momentum
- Current ball mass

Density and release angle must be adjustable using native sliders. Display measurements numerically with suitable units, distinguishing Matter.js simulation units from real SI units.

Also offer two quick presets:

**Heavy ball** — density 0.05

**Light ball** — density 0.0005

Provide `Reset & Start`, `Pause / Resume`, and `Reset` controls.

Changes to initial parameters should result in reproducible experiments. The scene must reset correctly when the learner switches between heavy and light presets.

### Key teaching points

**Building Momentum via Gravity**

As the wrecking ball swings downward, gravitational potential energy converts into kinetic energy. The ball accelerates and gains speed. Its momentum depends on both its mass and velocity.

**Scattering Effect**

A heavy ball striking much lighter blocks can transfer momentum to them. The blocks scatter, while the ball may continue moving with relatively little change in velocity.

**Experimenting with Mass**

Switch the ball density to `0.0005`, below the block density of `0.001`.

The much lighter ball may rebound or fail to break through the wall, depending on its speed, collision properties and tower stability.

Make the difference clearly observable without scripting an artificial collision outcome. Tune the starting conditions and collision properties for an instructive comparison.

Do not describe momentum as being absorbed or destroyed. Momentum is transferred among interacting objects and, in an isolated system, conserved.

### Mini quiz

Ask: "Was passiert normalerweise, wenn wir die Masse der Abrissbirne verringern, aber ihre Geschwindigkeit gleich lassen?" / "What usually happens when we reduce the wrecking ball's mass while keeping its velocity constant?"

Answers:

- Its momentum increases.
- Its momentum decreases. (Correct)
- Its momentum stays unchanged.

Provide immediate green/red feedback, a short explanation, and unlimited retries. No submit button.

## Page 3 — Momentum Transfer

Build a second, simpler Matter.js experiment with two objects colliding on a horizontal frictionless track.

Allow the learner to adjust:

- Mass of object A
- Mass of object B
- Starting velocity of object A
- Starting velocity of object B

Display each object's momentum and the total momentum before and after the collision.

Use a simplified one-dimensional collision model, or a carefully constrained Matter.js model, to make momentum conservation clearly observable.

Present:

**Total momentum before = Total momentum after**

Explain in German and English that momentum can move between objects without disappearing. Show signed momentum values to reflect direction.

If the numerical simulation produces small errors, use an appropriate tolerance rather than claiming exact equality.

Include a simple mini quiz asking learners to identify which quantity is conserved in a collision without net external impulse.

Use immediate green/red feedback, no submit button, and unlimited retries.

## Shared quiz behavior

Build one small reusable vanilla JavaScript quiz component for all three subpages.

- Feedback occurs immediately on selecting an answer.
- Correct answers use accessible green styling and an appropriate text message.
- Incorrect answers use accessible red styling and a brief learning hint.
- Never rely on color alone.
- No submit button.
- Unlimited retakes.
- No score tracking, accounts, cookies or persistence.
- Keyboard and touch accessible.
- Learners can move between pages regardless of quiz results.

## Visual and technical requirements

Reuse the site's existing light/dark theme, Sass tokens, shared header, navigation and footer.

Use native accessible sliders with compact instrument-style visualizations, preferably CSS or SVG rather than a new dial library.

Preserve responsiveness for desktop, tablets and mobile.

Do not add dependencies. Use the existing Matter.js installation.

Ensure Matter.js engines, runners, constraints, event listeners, canvases and observers are cleaned up correctly on navigation, and simulations can remount on BFCache restoration.

Prevent duplicate physics bodies on resize. Keep the simulation and its controls synchronized.

Respect reduced-motion preferences and provide a clear pause option.

Use original bilingual explanatory text. Do not display phrases such as "high-school explanation" or "secondary-school level".

Credit the German and English Wikipedia articles on momentum as factual references through the existing credits system.

Update the Vite multipage configuration, stage manifest, focused tests and relevant documentation.

Finally run lint, tests and build, fix any failures introduced by the work, and report only the changes made and checks actually completed.
