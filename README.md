# Roundware Help

The user help for the Roundware Admin, at help.roundware.app. Built with
[Starlight](https://starlight.astro.build) (MIT), on Netlify.

- `outline.md`: what the site covers, page by page, and what's still to decide.
- `src/content/docs/`: the pages, in Markdown. A file's path is its address:
  `src/content/docs/guides/custom-url.md` is `/guides/custom-url/`.
- `astro.config.mjs`: the sidebar.

The Admin links to these addresses, so once a page is in use, keep its
address (or add a redirect in `netlify.toml`).

```
npm install
npm run dev      # http://localhost:4330
npm run build    # into dist/, with search and dist/_headers
node tools/serve-built.mjs   # the built site with its headers: http://localhost:4332
```

The Content Security Policy is written by `tools/csp.mjs` after each build,
into `dist/_headers`, which Netlify serves along with `netlify.toml`'s other
headers. It lists Starlight's inline scripts by hash, so it follows Starlight
updates by itself. Something new from another site (a font, an embed) needs
adding to the policy there, or the browser will block it; try the built site
with `tools/serve-built.mjs` and watch the console.

Astro's usage reporting is turned off in the scripts and on Netlify.
