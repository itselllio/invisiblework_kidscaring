# The Invisible Work of Caring for Your Kid

A mobile-first interactive microsite that helps parents and caregivers of children with
disabilities count the hours of care work nobody sees. Each hour becomes a toy block, so the
weekly total turns into a tower they can download and share.

> **Independent growth concept, made for a Growth Intern application to Florence
> (florence.care). Not an official Florence site and not affiliated with Florence.**
> Numbers are self-reported estimates, not Florence time savings. No personal or health
> information is collected or stored.

## What's inside

| Section | What it does |
| --- | --- |
| Hero | Headline, subhead, "Count my hours" button |
| Calculator | 5 sliders (0 to 20 hrs/week) with +/- buttons and full keyboard support |
| Result | Live block tower, hours per week, per year (x52), and 40-hour work weeks (yearly / 40) |
| Next small step | 3-item checklist for the person's biggest category |
| Meet Florence | Two sentences and a link to florence.care |
| Share | Download a 1080 x 1350 PNG card (html-to-image) or copy a short text |
| For the Florence team | Collapsible: funnel, hypothesis, metrics |

Stack: React 19, Vite, Tailwind CSS v4, html-to-image, self-hosted Fredoka + Nunito fonts.
No backend.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

```bash
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Analytics

`src/track.js` exports `track(eventName, props)`. Right now it only logs to the console.
Events fired:

| Event | When |
| --- | --- |
| `calculator_started` | First slider or +/- change (once per visit) |
| `calculator_completed` | After starting, the result section is at least 35% on screen (once) |
| `card_downloaded` | PNG card generated and downloaded |
| `results_copied` | Results text copied |
| `cta_clicked` | "See how Florence helps" clicked |

To plug in a real tool (Plausible, PostHog, GA4, Segment), forward the call inside `track()`.
Never send personal or health information as props.

## Deploy

The Vite `base` is `./`, so the same build works at a domain root or in a subfolder.

### Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, choose **Add New > Project** and import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
4. Deploy.

Or from the command line: `npx vercel` (then `npx vercel --prod`).

### GitHub Pages

1. Push this folder to a GitHub repo on the `main` branch.
2. In the repo, go to **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push
   to `main`. The site appears at `https://<user>.github.io/<repo>/`.

## Accessibility notes

- Native range inputs with labels, `aria-valuetext` ("4 hours per week"), and +/- buttons
  with 44px touch targets.
- One polite live region announces the new totals after the person stops moving a slider.
- The tower has a text alternative listing hours by category; colors also differ by pattern.
- Visible focus rings, skip link, and all text checked against WCAG AA on the cream background.
- `prefers-reduced-motion` turns off the block drop, the number count-up and smooth scrolling.
