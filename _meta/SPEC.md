# Mai Muse Designs preview: SPEC

URL: https://naukhangreenwin.github.io/maimuse-preview/ (noindex, robots Disallow). Repo: NaukhanGreenwin/maimuse-preview. The `main` branch holds the built site; the `source` branch holds the Astro source.
Facts: BUSINESS.md (everything is sourced; there are no testimonials, awards, press or stats because none exist publicly). Greenwin is excluded everywhere.

## Pages
- `/`: hero film (real Crown Dental and dining photos, Ken Burns with crossfades and grain) > intro > pinned Crown Dental expanding frame > commercial duo with parallax > services marquee > pinned horizontal residential gallery > Meet Maya > the four service chapters > full-bleed dining zoom > selected clients (6, from the old site's logo wall, Greenwin removed) > footer CTA.
- `/portfolio/`: editorial grid of the 5 projects.
- `/portfolio/<slug>/`: a case study per project (crown-dental, windowed-dining-room, brass-onyx-ensuite, kit-kat-powder-bath, petal-chandelier-nursery). Each has a hero, facts, story, palette chips sampled from its photos, materials, a gallery with a FLIP zoom lightbox, and a link to the next project. Portrait phone-source projects use a split hero, never full-bleed (image quality gate).
- `/services/`: the 9 real services grouped into 4 editorial chapters (Plan, Visualise, Detail, Deliver).
- `/about/`: Maya's portrait (provided by NK), bio from LinkedIn/IG, career path, her own quote.
- `/contact/`: phone, email, address and service area. The form is disabled (preview).

## Design
Palette: ivory #F6F3EE, stone #E7E0D6, oak #C9B79C, taupe #AEA29B (from the logo frame), brass #A8865A, charcoal #2B2724.
Type: General Sans 300/400/500 for display, Inter Tight for body, both self-hosted. There is no serif in the site type. The Mai Muse logo itself is a serif wordmark, but it's her existing brand mark, vectorised as is.
Motion: Lenis, GSAP ScrollTrigger (scrubbed zoom in/out, pinned clip-path expand, horizontal pin with active-card scale, parallax, clip and wipe reveals, straight line reveals), velocity marquee, custom "View" cursor, magnetic buttons, cross-document View Transitions (curtain fallback), logo preloader (once per session), reduced-motion fallback.

## Assets
Real photos (all from Mai Muse's own and her builder's public Instagram posts) are listed with sources in assets-manifest.json. 12K masters are in masters-12k/ and brand/. Web images are AVIF up to 2560 and WebP from 640 to 3840 (5120 for landscape).

## Gaps
- There's no WebGL hero shader; the film is a GSAP Ken Burns sequence instead, which keeps it elegant and fast.
- Two IG reels (the ensuite reveal and the custom-home walkthrough) weren't harvested because they're video only.
- The before/after slider was left out because no real before/after pairs exist.
- No Houzz, Google Business, Yelp, HomeStars or BBB listing was found.
