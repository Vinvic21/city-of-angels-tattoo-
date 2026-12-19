# The City of Angels Tattoo: website

React 18 + Vite 5, single page, claymorphism design. The palette comes from the shop's own building: porch-cream siding, burgundy shutters, sky blue and navy. Fonts (self-hosted): Bricolage Grotesque Variable and Figtree Variable.

## Structure
- `index.html`: title, description, Open Graph/Twitter tags, JSON-LD (TattooParlor), noscript block
- `vite.config.js`: plugin that adds the canonical URL, og:url, og:image, JSON-LD url/image, sitemap.xml and the Sitemap line in robots.txt only when `VITE_SITE_URL` is set
- `public/`: favicon.svg, og-image.png (robots.txt and sitemap.xml are generated at build)
- `src/data/businessInfo.js`: every business fact, the hours and the services. `src/data/gallery.js`: photos, sizes, alt text
- `src/utils/hours.js`, `src/hooks/useOpenStatus.js`: live open/closed status in America/New_York
- `src/components/`: Header, Hero, PhotoStrip, About, Services, Gallery, Visit, Footer, Reveal, StatusChip

## Commands
```
npm install
npm run dev       # local development
npm run build     # production build into dist/
npm run preview   # serve dist/ locally
```

## Deploy (Vercel or Cloudflare Pages)
Build command `npm run build`, output directory `dist`. There is no router, so no rewrite rules are needed.

Set the environment variable `VITE_SITE_URL` to the final address, for example `https://your-domain.com` (it must start with `https://`, with no path and no trailing slash), then redeploy. Without it, the site has no canonical URL, sitemap or absolute og:image.

After deploying: open the URL on a phone and a desktop, click every link (call, directions, anchors, gallery), check `/robots.txt` and `/sitemap.xml`, and confirm the page loads without signing in.

## Google Search Console
Add the URL as a property, verify ownership (DNS record or HTML tag), then submit `https://your-domain.com/sitemap.xml`. This helps Google find the site. It does not guarantee anything about Google Maps.

## Google Business Profile
The verified owner can open the profile in Google Search or Maps, choose Edit profile, then add the website URL. Google decides whether to accept it; approval is not guaranteed.

## Facts used (from the supplied Google Maps listing)
Name: The City of Angels Tattoo. Address: 663 Georges Rd, North Brunswick Township, NJ 08902. Phone: +1 732-207-4680. Hours: every day 10 am to 12 am.

## Please verify with the owner
1. **Authorization**: that the shop wants this as its official website, and that you may use these photos.
2. **Thursday hours**: the listing only showed holiday hours for Thursday 24 Dec (9 am to 10 pm). Regular Thursday is assumed to be 10 am to 12 am like the other days. Fix it in `businessInfo.js` and in the JSON-LD in `index.html` if wrong.
3. **Services**: the four cards (freehand and custom designs, black and grey, colour work, lettering and fine line) are based on the listing's review topics and the photos. The wording is modest and has no prices.
4. **Photo rights** for all 12 images, and whether the customers shown are fine with it. Some tattoos contain names (the praying-figure thigh piece and the rose-script forearm piece).
5. **Directions link**: it is a Google Maps search for the name and address, not a saved place link. Replace it with the shop's own Maps link if wanted.

## Deliberately left out
Rating, review count and review text; staff names that appear only in reviews; the price range; the Latino-owned and LGBTQ+ friendly attributes (the owner can choose to add them); the in-store shopping, kerbside pickup and delivery labels; holiday hours; popular times. No Facebook, Instagram, WhatsApp, booking or contact form, because none were supplied. Customers are asked to call. There is no logo, so the "CA" badge is a simple lettermark, not a logo.

## Photos
Converted to WebP (quality 81) with the black screenshot bars trimmed. No carousel arrows, counters or date stamps were found in the supplied images. Left out: the ankle lettering photo with two names, and the hip/back butterfly photo (not a good fit for a homepage). To add them back, put a .webp in `src/assets/photos/` and add an entry in `src/data/gallery.js`. The storefront photo is the background for the hero, the "Have an idea?" card and the Visit slab.

## QA report
Performed: `npm install`; `npm run build` (succeeded with and without `VITE_SITE_URL`); canonical, og:image, JSON-LD url, sitemap.xml and robots.txt output checked in both cases; open/closed logic run in Node for 10:00, 9:59, 23:59 and 00:00 in the shop's time zone; headless Chromium page load at 1280 px and 390 px wide with no console errors and no horizontal scrolling; desktop screenshot reviewed; a search for leftover names, placeholders and example domains found none.

Not performed: mobile screenshot review, mobile menu and lightbox keyboard testing, Lighthouse, contrast measurement tools, deployed-site, HTTPS and redirect checks, Search Console checks.

## Known limitations
Only the homepage exists. The Thursday hours are an assumption (see above). The og-image is a simple generated card. Photo rights have not been verified.
