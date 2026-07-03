# Deploying Team Viviana 2.0 to Cloudflare

The site is fully static (HTML/CSS/JS + images). All deployable files live in **`public/`**.

## Option A — Cloudflare Pages (easiest, no CLI) ✅

1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Upload assets**.
2. Upload the file **`viviana2.0-site.zip`** (or drag the **contents** of the `public/` folder).
   - Important: upload so that `index.html` sits at the **root** of the upload (it already does inside the zip).
3. Give it a project name (e.g. `viviana2`) and click **Deploy**.
4. Your site goes live at `https://<project>.pages.dev`.

## Option B — Cloudflare Workers (with Wrangler CLI)

This repo already has a `wrangler.jsonc` that serves `public/` as static assets.

```bash
# one-time
npm install -g wrangler
wrangler login

# deploy
wrangler deploy
```

Live at `https://viviana2.<your-subdomain>.workers.dev`.

## Custom domain
In the Pages/Workers project → **Custom domains** → add your domain (e.g. `viviana2.0.example.com`).

## Notes
- Fonts load from Google Fonts CDN — works on any public deployment.
- No build step, no dependencies. Editing any file in `public/` and re-uploading (or `wrangler deploy`) updates the site.
