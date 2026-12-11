# Ozioma Udoette — static portfolio

A plain HTML, CSS and JavaScript site styled with Tailwind CSS. There is no build step.

## Files

- `index.html`: the page. Tailwind classes handle layout, colour and components. A small `<style>` block holds the animations.
- `assets/js/content.js`: all repeated content (stats, services, samples, certificates, testimonials, FAQ). Edit text here.
- `assets/js/main.js`: behaviour (theme, menu, trust strip, reveals, tilt, timeline, work viewer, testimonials, FAQ, cookies, analytics).
- `assets/img/`: your own image overrides (optional).
- `supabase/functions/work-explanation/`: the AI explanation endpoint, deployed separately.
- `scripts/fetch-assets.mjs`: optional. Downloads the images for an offline copy.

## 1. Images

Images load straight from the Lovable project, so there is nothing to download. The full addresses are in `IMAGE_URLS` in `assets/js/content.js`.

To use your own picture for any image:
1. Put your file in `assets/img/`, for example `assets/img/raci-matrix.png`.
2. In `assets/js/content.js`, add a line to `IMAGE_OVERRIDES`:

       const IMAGE_OVERRIDES = { "raci-matrix.png": "assets/img/raci-matrix.png" };

The key is the image's original file name, which appears in `IMAGE_URLS`. The override applies to the page, the case studies, the work samples, the certificates and the testimonials.

If you change a work-sample image, also update the matching entry in `IMAGE_URLS` in `supabase/functions/work-explanation/index.ts`, so the AI describes the new picture. The function reads images from that map, not from your local folder.

To keep an offline copy, run `node scripts/fetch-assets.mjs /path/to/original-project`. This saves the images to `assets/img/` with their original names. You can then point overrides at them.

## 2. Preview locally

    python3 -m http.server 8080

Open http://localhost:8080. Note: the AI explanation form only works after you deploy the endpoint (step 4).

## 3. Settings

In `assets/js/content.js`, check the `config` block:
- `siteOrigin`: your live site address.
- `aiEndpoint`: your Edge Function URL (after step 4). Leave empty to hide the AI form.
- `ga4MeasurementId`: your Google Analytics ID. Leave empty to turn analytics off.

In `index.html`, update the `<link rel="canonical">` and the Open Graph tags to your final domain.

## 4. Deploy the AI endpoint (optional)

The AI explanation feature needs a server to hold the API key, so it runs as a Supabase Edge Function.

    supabase functions deploy work-explanation --no-verify-jwt
    supabase secrets set LOVABLE_API_KEY=... SITE_ORIGIN=https://your-site.example

Then put the function URL in `config.aiEndpoint`. The function only accepts requests from `SITE_ORIGIN`.

The original React project kept a "blocked" flag in a Supabase table after an access error. That is not carried over. Add it back if you still use that table.

## 5. Host the site

Upload the folder to any static host, such as Netlify, Cloudflare Pages, GitHub Pages or Vercel. There is no build command and the output folder is the project root.

## Versions to check

The page loads these from CDNs. Each is pinned to a specific version:
- Tailwind CSS browser build `@tailwindcss/browser@4.1.11`
- Lucide icons `lucide@0.460.0`
- Google Fonts: Bricolage Grotesque and Figtree

If you update any of them, test the page again, because class names and icon names can change between versions.
