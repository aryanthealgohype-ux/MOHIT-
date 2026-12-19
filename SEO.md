# SEO: what is done, and what only the owner can do

## Already in the code
Title, description, keywords, canonical, Open Graph and X cards, share image, favicon and app icons,
`sitemap.xml` (with images), `robots.txt`, web manifest, structured data (person, studio, services, FAQ) and an FAQ section.
Edit them in `src/lib/seo.ts`.

## Go live (needed before Google can see anything)
1. Deploy and connect your domain.
2. Set `NEXT_PUBLIC_SITE_URL=https://your-domain` in the host's environment variables, then redeploy.

## Google Search Console
1. Open https://search.google.com/search-console and add the domain.
2. Choose "HTML tag", copy the code into `GOOGLE_SITE_VERIFICATION`, redeploy, press Verify.
3. Submit `https://your-domain/sitemap.xml`, then use URL Inspection > Request indexing.

## Local SEO
- Create a Google Business Profile (https://business.google.com): category "Photographer" or "Video production service",
  service area Delhi NCR, real photos, phone and website.
- Use exactly the same name, phone and city everywhere.
- Ask real clients for reviews. Never write or buy them.

## Off-page
- Link the site from Instagram, YouTube and LinkedIn, and add those links in `src/content/profile.ts`.
- Ask clients, venues and event partners to credit you with a link.
- List on relevant directories (Justdial, Sulekha, Behance, Vimeo).
- Do not buy bulk backlinks: Google penalises it.

## Content that brings traffic
- Replace AI concept and stock images with real project photos.
- Add a page per service and per real project (more pages means more searches you can appear for).
- Check real search volumes in Google Keyword Planner and update `keywords` and headings.
