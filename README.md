# Preetam Priyabrat, portfolio

One page, built by hand. No framework and nothing to install.

## Change something

| To change | Open |
| --- | --- |
| Projects, funnel questions, LinkedIn posts | `site/data.js` |
| Project order, short project copy, the four numbers | `site/copy.js` |
| Headline, experience, education text | `index.html` |

## See it on this computer

```
node .claude/serve.mjs
```

Then open http://localhost:4173

## Put it online

Netlify runs `node build.mjs` on every push to GitHub and serves the `dist` folder. The settings are in `netlify.toml`, so there is nothing to fill in on the Netlify site.

The build stops with an error if a picture or file the page needs is missing, so a broken version never goes live.

## Three versions of the same page

`site/tier.js` runs first. It reads the graphics chip, memory, processor cores, screen and connection, then picks one. The structure, words and controls are the same in all three.

| Version | For | What changes |
| --- | --- | --- |
| Full | Good graphics | Full sharpness, all effects |
| Balanced | Everyday laptops | Slightly softer 3D, no background blur on icons, lighter video |
| Light | Older or low-memory devices | 30 frames a second, smaller pictures, normal browser scrolling |

If scrolling is not smooth, the page steps down one version by itself. To look at one version, add `?v=full`, `?v=balanced` or `?v=light` to the address. `?v=auto` goes back to automatic.
