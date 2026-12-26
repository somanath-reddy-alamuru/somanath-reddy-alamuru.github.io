# Portfolio: Alamuru Somanath Reddy

A static site in plain HTML, CSS and JavaScript. There is no build step, no dependency to install and no secret to configure.

## Run locally (CMD, inside this folder)

    python -m http.server 5178

Then open http://localhost:5178

## Edit

| To change | Open |
|---|---|
| Projects, skills, citations, question routes, ask box answers | `script.js`, the block at the top |
| Introduction, internship, ResearchIQ, education, contact | `index.html` |
| The playable bus map | `bus.js` |
| Star pictures | `figures` in `script.js` |
| Colours and layout | `style.css` (light and dark colours are at the top) |
| Photo | replace `assets/somanath.webp` (transparent background) |
| Résumé | replace `assets/Alamuru_Somanath_Reddy_Resume.pdf`, same file name |

The ask box is a BM25 keyword search over the `facts` list. It runs in the browser, calls no AI service, and declines when less than half of the question is covered.

Each numbered citation (`data-s="1"`) points to an entry in `sources` in `script.js`. If you change a claim, update its source too.

## Publish free on GitHub Pages

1. On GitHub, create a **public** repository named exactly `somanath-reddy-alamuru.github.io`.
2. Choose "uploading an existing file", drag in everything inside this folder (including `assets`), and commit.
3. Open Settings > Pages. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`, and save.

The site appears at https://somanath-reddy-alamuru.github.io within about 10 minutes. To update it, upload the changed file again.

GitHub Pages is free for public repositories. The link preview image and canonical address in `index.html` assume this address, so change them if you host it elsewhere.

The résumé PDF contains a phone number and becomes public with the site.

## The bus map

`bus.js` draws the two campus routes in 3D on a canvas, with no library. Stops come from the internship project. Arrival times use the same calculation as the app: road distance, including the turn at each end, divided by 5 m/s. The bus is simulated. Road shapes are © OpenStreetMap contributors and were tidied for this page.

## Pictures

- `shot-ask.webp`, `shot-scores.webp` and `shot-aria.webp` were taken from the live apps on 26 December 2026.
- `bus-student.webp`, `bus-driver.webp` and `bus-admin.webp` show the real BusSync app running locally with sample data. The map in them is © OpenStreetMap contributors.
- Other pictures show saved results, command output or a simple diagram.
