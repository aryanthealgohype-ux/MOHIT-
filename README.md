# Mohit Anand | Creative Studio

Single-page portfolio: Next.js 16, React 19, Tailwind CSS 4, HeroUI 3, Motion, Lucide.

    npm run dev      # http://localhost:3000
    npm run build && npm start

## Editing
Everything lives in `src/content/profile.ts`.

- **Links and email:** fill in `contact`. Empty values show as "link to be added".
- **Your photos:** put files in `public/images/`, point the entry at it and set `placeholder: false`.
- **Projects:** add `title`, `description` and optionally `video` (e.g. `/videos/reel.mp4`) in `works`.
- **Portrait and books photos:** replace the two `<Slot>` components in `src/components/Sections.tsx` with `<Frame>`.

## Contact form and domain
Copy `.env.example` to `.env.local`.
The contact form emails enquiries through Resend (`RESEND_API_KEY`); without the key the form says the message was not sent. The visitor's confirmation email also needs `CONTACT_FROM_EMAIL` on a domain verified in Resend.
`NEXT_PUBLIC_SITE_URL` enables the canonical URL and correct social-preview links.

## Before launch
The current photos are free-licence stock (Freepik, via Magnific) used as labelled placeholders.
Replace them, or check the licence's attribution terms first.
Confirm you may name the listed brands, and verify the experience figures.

## Home and intro artwork

- `public/images/hero-camera.jpg` (hero) and `intro-on-field.jpg`, `intro-film.jpg`, `intro-mountain.jpg` (introduction) are cropped from the supplied design mockups. Replace them with full-resolution originals for large screens.
- Showreel: put the file in `public/videos/` and set `showreel` in `src/content/profile.ts`. Until then the play button shows a labelled placeholder slideshow.

## Selected Work

Cards and filters are `works` and `workFilters` in `src/content/profile.ts`. The `work-*.jpg` images are AI concept art, tagged "Concept visual" on the site. Replace them with real project photos and set `placeholder: false`.
