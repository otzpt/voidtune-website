# voidtune-website

The VOIDTUNE and Codebreu (previously V-Agent) sites. Plain static HTML with one shared
stylesheet, no build step and no framework.

```
voidtune.html                   VOIDTUNE page (served at / on its domain)
codebreu/index.html             Codebreu page(served at / on its domain)
companion/index.html            placeholder for the phone app
assets/site.css                 shared colours, type and layout
assets/fonts/                   Anybody and Instrument Sans (OFL), self-hosted
assets/tweak-demo.js            the "try a tweak" demo on the VOIDTUNE page
assets/latest.js                fills in the current release
api/latest.js                   serverless: current release from GitHub
img/                            images the pages use
uploads/                        original screenshots
google03a73d05a97838af.html     Google Search Console verification
```

The demo's registry values are copied from `TweakCatalog.cs` in the VOIDTUNE
repo. Update `assets/tweak-demo.js` when one of those tweaks changes.

## About this project

This is vibecoded and made for my own personal use. It is on GitHub for
version control and backup, and so anyone looking for the VOIDTUNE projects
can find the site's source.

## Local

No tooling required. Links start at the site root, so use a local server and
open `/voidtune.html` or `/codebreu/`:

```bash
python3 -m http.server 8000
```

## Two sites, one repo

| Domain | Serves |
| --- | --- |
| [voidtune-website.vercel.app](https://voidtune-website.vercel.app) | `voidtune.html` |
| [v-agent-ide.vercel.app](https://v-agent-ide.vercel.app) | `codebreu/index.html` |

Both Vercel projects deploy this same repo; a host-conditional rewrite in
`vercel.json` decides which page `/` serves. No duplicated assets.

Two things that are easy to get wrong here, both learned the hard way:

- **Rewrites only apply when no file matches the path.** An `index.html` at the
  repo root would match `/`, and the host rule would never run. That is why the
  landing page is called `voidtune.html`.
- **`cleanUrls` must stay off.** It 308s `/googleXXXX.html` to the extensionless
  path, and Google Search Console checks that exact `.html` URL.

`vercel.json` otherwise ports the old `netlify.toml`: the same cache and
security headers for `/icon.png`, `/assets/*` and HTML.

## Download links

Buttons read the current release from `/api/latest?repo=voidtune|codebreu`,
which asks the GitHub releases API server-side and caches the answer at the edge
for an hour (`stale-while-revalidate` for a day). Server-side because GitHub
allows 60 unauthenticated requests/hour *per IP*, which one shared office NAT
can exhaust for everybody behind it.

It is progressive enhancement: the HTML ships a real, working link and a real
version, and JavaScript only overwrites them once the API answers. If the API
is down the page still offers a valid, if older, download.

```html
<a data-latest="voidtune">Download</a>                        <!-- href only -->
<a data-latest="voidtune" data-latest-asset="portable">…</a>   <!-- that asset -->
<span data-latest="voidtune" data-latest-tpl="{kind} · {size}">…</span>
```

`/assets/*` is cached for a week, so **bump the `?v=` on the script and
stylesheet tags whenever one of those files changes** — otherwise returning visitors keep the old
copy.

Pushing to `main` runs `.github/workflows/deploy.yml`: it checks every page
parses and that every local link resolves to a file that exists, then deploys.
The deploy step needs a `VERCEL_TOKEN` repository secret; without it the check
still runs and the deploy skips rather than failing the build.

## History

Previously hosted on Netlify; the old Netlify URL now redirects here.

The site source was not in any repo, and the Netlify deploy had been replaced
by that redirect. The pages, shared assets, icons and the Google verification
file were recovered from local downloads; an earlier, flat, single-file version
of the site also exists in the Wayback Machine's 2026-05-26 snapshot, which is
what confirmed the original URL structure.

An interactive 3D version of this site was built and then reverted — it lives
on the `3d-cinematic` branch (React, three.js, FastAPI backend, C helper that
measures real cache latency). Nothing from it is deployed. To look at it:

```bash
git checkout 3d-cinematic
```
