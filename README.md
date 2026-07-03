# Team Viviana 2.0 — Viviana CHS Election Campaign

A single-page static campaign website for **Team Viviana 2.0**, contesting the Viviana CHS Society Managing Committee election.

> **Slogan:** _"Same commitment, new momentum"_
> Experience · Performance · Transparency · Vision 2031

## Sections
- **Candidates** — full panel nomination across General, Women and Reserved (VJNT / OBC / SC/ST) categories.
- **Achievements** — proactive initiatives already delivered for the society.
- **Vision 2031** — eight forward-looking commitments (safety, infrastructure, sustainability).
- **How to Vote** — the society election voting process and rules.

## Run locally
It's a static site — just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy (GitHub Pages)
1. Push to GitHub (this repo).
2. Repo **Settings → Pages → Source: `main` branch / root**.
3. The site publishes at `https://<user>.github.io/viviana2.0/`.

## Structure
```
index.html          # page markup
css/style.css       # navy & gold campaign theme
js/script.js        # candidate / achievement / vision data + interactions
assets/             # official campaign posters
```

Built as a static site — no build step, no dependencies.
