# Site contract

Read for lesson stages, browser behavior, privacy, or external service changes. `styleguide.md` remains the source for presentation.

- Keep the site static with full-page navigation. Give each stage an explicit ID, separate HTML page and entry module, and declared transitions. A direct static URL cannot be protected by client-side stage state.
- Load Matter.js only for a stage that needs physics. On `pagehide`, stop loops, timers, listeners, observers and workers; clear Matter.js resources and detach canvas/DOM references. Remount safely after `pageshow.persisted`. Do not claim to force garbage collection.
- Build dynamic DOM with `textContent` and DOM APIs. Avoid untrusted `innerHTML`, `eval`, and unnecessary storage. Prefer native browser controls; get approval before a new polyfill or API dependency.
- Keep optional analytics and external services disabled until approved. Block non-essential cookies, tracking, and third-party requests before affirmative consent; support withdrawal. The existing theme preference is documented in `cookie.md`.
- Treat privacy and legal copy as requiring human review for the actual deployment. Do not claim automatic legal compliance.
