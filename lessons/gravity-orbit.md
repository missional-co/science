# Gravity 2: Orbit and sheet analogy / Umlaufbahn und Tuchmodell

Stage ID: `gravity-02`; place it after `stage-01` (free fall) and before `stage-02` (the force formula, now Gravity 3).

Goal: Show how an inverse-square attraction can bend a small body's path into an orbit. Distinguish the calculated Newtonian force from the visual sheet analogy.

Activity: One bilingual page with one Matter.js entry script and no quiz. Use a 640 × 360 canvas. Set `engine.world.gravity.y = 0`. Fix a large, high-mass central circle near the center and put a smaller, lower-mass circle at distance `r` with an initial perpendicular velocity. On each `beforeUpdate`, calculate the center-to-center vector and apply `F = G M m / r²` toward the large body with `Body.applyForce`; clamp the minimum distance to avoid a singular force at contact. Let users drag from the smaller circle to choose a launch velocity, with a keyboard-accessible Reset / Launch fallback.

Appearance: In Matter.js `afterRender`, draw a subtle 2D grid behind the bodies. Warp grid points toward both masses with a bounded `mass / distance` visual rule, add a fading trail behind the smaller body, and draw a current force-direction arrow. The grid is an analogy only; it is not a calculation of spacetime curvature or of the force. [NASA explains this limitation](https://science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/qa_sp_pr.html).

Controls: Overlaid desktop controls for Mass `M`, Mass `m`, and model gravitational strength `G` that update live, plus Reset / Launch. On narrow screens the controls can flow below the canvas. Label the numbers as model units, not SI values of the physical gravitational constant.

Supplied content or sources: [OpenStax High School Physics 7.2](https://openstax.org/books/physics/pages/7-2-newtons-law-of-universal-gravitation-and-einsteins-theory-of-general-relativity), [Matter.js Engine events](https://brm.io/matter-js/docs/classes/Engine.html), [Matter.js Body.applyForce](https://brm.io/matter-js/docs/classes/Body.html), and the NASA analogy note above.

Acceptance: Orbit starts automatically unless reduced motion is requested; the three controls alter the force live; drag release launches the smaller body; Reset / Launch restores a usable orbit; the grid, trail, and arrow remain visible; pagehide cleans Matter.js resources and a back-forward-cache restore remounts safely; the page links Free fall → Orbit → Gravitational force.
