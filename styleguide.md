# Style guide

## Shared navigation

Every HTML page imports the shared navigation module. The module imports [navigation.json](./navigation.json) and creates the same hidden menu for every page. Add future pages to that JSON; do not hardcode page links in individual HTML files.

The menu is a circular control beside the theme control where available. It opens a right-side overlay with keyboard-close support, a backdrop, focusable links, and a high stacking order.

The menu uses the locally installed Font Awesome Free solid icons `fa-bars` and `fa-xmark`. The package is MIT licensed and is included in generated credits. Do not add a remote icon font or new icon artwork.

## Content

Keep interface copy concise. Do not add filler explanations, slogans, or invented lesson text.
