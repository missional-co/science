# Ohmsches Gesetz / Ohm’s law

Stage ID: `stage-04`

Goal: Explain `U = R · I  (Deutsch)     V = I · R  (English)` in easy German and English for high school students.

Activity: One page with a formula explanation, a worked example, two accessible sliders, a live calculated result, and one multiple-choice quiz.

Supplied content or sources: [LEIFIphysik: Ohmsches Gesetz](https://www.leifiphysik.de/elektrizitaetslehre/ohmsches-gesetz-kennlinien/grundwissen/ohmsches-gesetz).

Acceptance: Formula and units are correct; changing either slider updates the result; the quiz checks one answer; the page has one JavaScript entry; homepage, shared navigation, stage manifest, and Vite include the lesson; format, lint, test, and build pass.

Additonal
this is for a new branch, dont follwo the rules about cdn or page formatign. use the idea. this is for V=IR
Create a single-file, interactive HTML5 + JavaScript + Matter.js physics simulation that teaches kids Ohm’s Law (V = I × R) using a closed-loop hydraulic/battery analogy.

1. Visual Scene & Closed-Loop Layout:

- Battery-Shaped Bucket (Voltage Source): Draw a clear battery-shaped container (with a + terminal cap at the top, a golden voltage glow band, and a funnel nozzle at the bottom) filled with ~80–100 small glowing blue circle particles ("electrons").
- Adjustable Height = Voltage (V): Raising the Voltage slider physically lifts the battery container higher on the canvas, increasing gravitational potential energy and pressure into the outlet pipe.
- Variable-Width Resistor Pipe (R): Below the battery outlet, build a vertical or angled resistor channel made of two movable parallel walls. Adjusting the Resistance slider narrows or widens the gap between these walls. Inside the resistor section, place a few small static "atom" pegs so electrons visibly bounce/collide, and tint the resistor walls faintly warm orange as collisions increase.
- Exit Lightbulb / Paddle Wheel: Right below the resistor pipe exit, place a small spinning paddle wheel and a lightbulb graphic whose rotation speed and brightness scale smoothly with the measured current (I).
- Closed-Loop Return ("Battery Lift / Pump"): Electrons exit the resistor into a bottom - catch tray, then enter a vertical return elevator tube on the left side with animated upward arrows (↑ ↑ ↑) that smoothly lifts them back up and drops them into the top of the battery—maintaining a constant steady-state voltage without draining out.

2. Controls & Live Readouts (Kid-Friendly UI):

- Place two clean sliders below the canvas:
  1. Voltage (V) — adjusts the battery height (e.g., 1V to 12V).
  2. Resistance (R) — adjusts the resistor pipe width (e.g., 1Ω to 10Ω).
- Display three large, color-coded live numeric readouts at the bottom matching the formula V = I × R:
  - Voltage (V) in Volts (yellow/gold)
  - Current (I) in Amps (cyan/blue) — measured via a rolling 1.5-second particle counter line across the pipe exit, smoothed so the number doesn't jitter wildly.
  - Resistance (R) in Ohms (orange/red)

3. Technical & Physics Requirements:

- Load matter.js from a reliable CDN (e.g., cdnjs).
- Prevent particles from tunneling or getting stuck in corners by using rounded static wall segments, generous funnel angles, and gentle anti-clumping jitter inside the battery.
- Use clean, modern canvas styling with clear labels (Battery = Push (V), Narrow Pipe = Resistance (R), Electron Flow = Current (I), Battery Pump = Closed Loop).
