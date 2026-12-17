# Ostrander Advisory: consulting website template

A website for an independent consultant or a small firm: services with fixed scopes, how an engagement runs, case studies, Markdown insights and a book-a-call link. Built with Astro as a fully static site.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-consulting)

## What's included

- Home page with a one-page "diagnostic summary" beside the headline: a small before and after chart and a findings table, all from your data file
- Services page with length, fee, what's included and who each service suits
- Approach in four steps, from first call to handover
- Case studies, each with the situation, what was done and the results (the demo figures are marked as sample)
- Insights: articles written in Markdown in `src/content/insights/`, with a list page, reading time and their own pages
- About page with background, credentials and quick facts
- Book a call button that goes to any scheduling link you choose (Cal.com, Calendly, SavvyCal or your own)
- Contact form that works without a server
- Structured data, Open Graph tags, sitemap, robots.txt and favicon
- Responsive down to 360px, keyboard friendly, visible focus styles and reduced motion respected
- No tracking and no third-party scripts

## Run it locally

You need Node 22.23 or newer and pnpm.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # static site in dist/
pnpm preview   # serve the build
```

## Make it yours

- **Content:** `src/data/site.ts` holds your name, contact details, booking link, the home page text and diagnostic summary, services, approach steps, case studies and the About page.
- **Insights:** add a Markdown file to `src/content/insights/` with a `title`, `description` and `date` at the top. It appears on the Insights page on the next build.
- **Booking:** set `bookingUrl` in `src/data/site.ts` to your scheduling page.
- **Contact form:** set `PUBLIC_FORM_ENDPOINT` to a form service address (Formspree, Basin, a Supabase function or similar). With no endpoint set, the form shows a short note and opens the visitor's email app addressed to your `email`.
- **Site address:** set `SITE_URL` (for example `https://www.yourname.com`) so the sitemap, canonical links and social previews use it.
- **Colours and fonts:** the variables at the top of `src/styles/global.css`. Fonts are Literata and Albert Sans, self-hosted through Fontsource; swap the packages and the `--font-*` variables to change them.
- **Portrait and social image:** the About portrait is an SVG placeholder in `src/pages/about.astro`; replace it with your photo using Astro's `<Image>`. Replace `public/og.png` (1200 x 630).

Copy `.env.example` to `.env` to set the variables locally. On Cloudzyro, add them in your site's environment settings.

## Deploy

Click the button above to make your own copy and put it online, or push your copy to GitHub and connect the repository in the Cloudzyro console. It builds with `pnpm build` and serves the static `dist/` folder.

## Stack

- [Astro](https://astro.build) 7, static output, content collections for insights
- `@astrojs/sitemap`
- Literata and Albert Sans via Fontsource
- Plain CSS and a few lines of TypeScript for the menu and the form

## License

MIT, see [LICENSE](./LICENSE).
