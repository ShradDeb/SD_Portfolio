# Shraddha Debata portfolio

Plain static files, no build step. Host `index.html`, `app.js` and `content.js` together on any static host.

- Monthly update: edit `content.js` only. Change `updated`, add a line at the top of `updates`, and add to `projects`, `more` or `jobs`. The Ask box searches whatever is in this file.
- A new project's `shape` can be chip, vial, pages, clusters or wafer. New particle shapes go in `shapes` and `pose` in `app.js`.
- The introduction, the Micron panel, links and email address are in `index.html`.
- The first design is in the Git history (the first commit).
- "Book a 1:1" form: set `bookingEndpoint` in `content.js` to a form service address (JSON POST) for direct delivery. While empty, it opens a filled-in email draft. `#book` at the end of the site address opens the form.

## Hosting on GitHub Pages

Settings, Pages, "Deploy from a branch", branch `main`, folder `/ (root)`. Every push to `main` goes live at https://shraddeb.github.io/SD_Portfolio/

`share.png` is the picture shown when the link is shared. If the address changes, update the links to it at the top of `index.html`.
