# Reibung / Friction

Stage ID: `stage-06`

Goal: Explain that friction opposes relative sliding, changes mechanical energy into heat, and can be reduced or calculated with simple models.

Activity: Five sequential bilingual lesson pages using Matter.js: hand-rubbing and glove friction, a zoomed-in rough-surface model, lubrication, static-friction calculation, and kinetic-friction calculation.

Supplied content or sources: [Wikipedia: Friction](https://en.wikipedia.org/wiki/Friction), especially the simulated rough-surface blocks, static friction, kinetic friction, lubrication, and Coulomb friction sections. The page copy should be original and age-layered; the experiments are visual models, not microscopic measurements.

## Lesson sequence

1. **Was ist Reibung? / What is friction?** Explain the same idea for a 6-year-old, 10-year-old, 15-year-old, and 20-year-old reader. Ask learners to rub their hands and notice warmth. Matter.js shows two gloves: dragging one farther increases warm-looking lines; a stick mode turns the tips red and releases fire emojis.
2. **Was passiert wirklich? / What is really happening?** Use a zoomed-in Matter.js model of two rough sticks. Learners see uneven edges catch, deform, and release. Explain that real surfaces are rough at small scales and that the model is inspired by the rough-surface block illustration on Wikipedia.
3. **Schmierung / Lubrication.** Show two metal surfaces with rough edges. Optional water, oil, and grease buttons add a layer between them; water visibly flows through the gap and all three choices reduce contact and wear in the model. State that real lubricant performance depends on materials and conditions.
4. **Statische Reibung berechnen / Calculate static friction.** Let learners change mass, static coefficient, and applied horizontal force. Calculate `F_N = m · g`, `F_s,max = μ_s · F_N`, and whether the block stays still. Use Matter.js for the block and a force arrow; keep the educational calculation visible.
5. **Gleitreibung / Kinetic friction.** Continue with a moving block. Let learners change mass, kinetic coefficient, and push force; calculate `F_k = μ_k · F_N` and the model acceleration while Matter.js shows the block slowing or moving.

Search tags: Reibung, Friction, statische Reibung, static friction, Gleitreibung, kinetic friction, Schmierung, lubrication, Reibungskraft, friction force, Normalkraft, normal force, Haftreibung, coefficient of friction, μs, μk, Matter.js, Wärme, heat, Verschleiß, wear.

Acceptance: Five direct-access lesson pages are bilingual, keyboard-accessible, responsive, and linked sequentially. Matter.js experiments are resettable and cleaned up on navigation/BFCache restoration. The homepage, navigation, stage manifest, topic index, Vite inputs, locale metadata, credits, and focused tests include the new lesson. No new dependency or tracking is added.
