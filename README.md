# LEVEL UP WITH CAP. H: website

A seven page static site for Captain Omar (Omar Hisham Ahmed), personal fitness coach. Plain HTML, CSS and a little JavaScript. No framework, no build step, no CDN, no external requests at all. Fonts are self-hosted.

## Pages

| File | Page | Nav label |
| --- | --- | --- |
| `index.html` | Home: hero, tagline marquee, index into the six other pages | brand logo |
| `about.html` | About (01) and Credentials (02) | About |
| `services.html` | Services (03) and How it works (04) | Services |
| `pricing.html` | Pricing (05) | Pricing |
| `results.html` | Results, before and after (06) | Results |
| `faq.html` | FAQ (07) | FAQ |
| `contact.html` | Contact (08) | Contact |

Every page carries the same header, footer, WhatsApp action and mobile sticky bar. The nav marks the current page with a gold label and rule, and sets `aria-current="page"`. Section numbers run 01 to 08 across the site, so About on its own page still reads as chapter 01.

There are no in-page anchor links between sections. The nav and footer point at real pages. The only `#` link left is the keyboard skip link at the top of each page, which is an accessibility affordance rather than navigation.

## How to look at it

Serve the folder, then open `http://localhost:8000/`:

    python3 -m http.server 8000

Prefer the local server over double-clicking a file. Opening the pages straight from disk works, but Chrome refuses the font preload and the manifest over `file://`, so what you see locally is not quite what the host will serve. Page to page links work either way.

## How to publish it

Upload the whole folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or plain shared hosting). Nothing needs compiling. Keep the HTML files at the root, since all asset paths and links are relative to it.

Before publishing, replace the placeholder domain `https://baselayman12.github.io/level-up-with-cap-h/`. It appears in:

- every page's `<link rel="canonical">`, `og:url`, `og:image` and `twitter:image`
- the JSON-LD block on `index.html` (`url` and `image`)
- `sitemap.xml`, one entry per page
- `robots.txt`, the `Sitemap:` line

Regenerate `assets/img/og-image.jpg` if the name or branding changes. That is the picture that shows when a link is shared.

## Files

    index.html  about.html  services.html  pricing.html
    results.html  faq.html  contact.html
    favicon.ico
    site.webmanifest
    robots.txt
    sitemap.xml
    README.md
    assets/
      css/style.css         single stylesheet, mobile first, shared by every page
      js/main.js            menu, header state, scroll reveals, FAQ accordion, year
      fonts/
        Montserrat.woff2    variable, display weights 700 to 900
        Inter.woff2         variable, body weights 400 to 600
      img/
        hero-600 / hero-900       gym hero, webp with jpg fallback
        about-800                 outdoor portrait
        portrait-600              black shirt portrait, used as the inset
        logo-mark.png             the badge, transparent, 640x611
        logo-mark-256.png         nav, footer and contact panel
        icon-192, icon-512        manifest icons
        apple-touch-icon.png
        favicon-32, favicon-48
        og-image.jpg              1200x630 share image
        results/
          pair-1-before, pair-1-after
          pair-2-before, pair-2-after
          README.txt              read this before replacing the photos

## What is real and what is a placeholder

Real, given by the coach:

- Name, moniker, brand name, tagline, the handle `LEVELUP_WITH_CAP.H`
- WhatsApp number 01553990060, and the TikTok account
- The five services: private coaching, online coaching, nutrition plan, personalized program, workout and nutrition tables
- Both certificates: Qualified Personal Trainer (QPT Course), Origin Education, 30 August 2024, certificate number 010000524-1445; and the Ramadan Training workshop, certificate of attendance, Origin Education, 2026, signed by Dr. Mahmoud Farag
- Prices in EGP: 1 month 1,200; 3 months 3,000; 6 months 4,500; 12 months 7,000
- Four client photographs, in two before and after pairs
- All photography on the site

Placeholder:

- Nothing. Every fact on the site came from the coach.

Deliberately absent, because nobody supplied it and it must not be invented:

- Written testimonials. The before and after pairs carry the proof.
- The gym he captains at, and the area he trains in. The FAQ says to message him for that.
- Check-in cadence, session length, cancellation terms
- Years of experience, client counts, success rates
- Any certification beyond the two documents above

## Notes on the numbers

- The monthly rate on each plan card is the plan price divided by its length: 1,000, 750, and 583 for the three, six and twelve month plans. Twelve months divides to 583.33, so the card shows 583 rounded down.
- The saving is against paying the one-month rate for the same number of months: 600, 2,700 and 7,400 EGP.
- The figures row above the plans uses only these numbers plus the 2024 certificate date. No other statistics appear anywhere on the site.

## The before and after section

Pair 1: `pair-1-before` then `pair-1-after`. Pair 2: `pair-2-before` (beach) then `pair-2-after` (lean, gym). Both clients agreed to appear on a public site.

The section makes no claim about how long either transformation took, what either client weighed, or what program either followed. Nothing was invented to fill that space, so do not add captions that assert it. If the coach supplies real details later, they can go in as a short line under each pair.

## Design system, in short

- Palette sampled from the logo: near-black, ivory, and the logo gold. Gold is an edge, a rule, a hairline and a small accent. It is never a large flat panel behind text.
- The hexagon from the logo badge is the structural motif: the numbered section markers, the dividers between bands, the marquee separators, the teaser index numbers, and the cut corners on the photography.
- Display type is Montserrat at 800 to 900 with tight tracking; body is Inter; labels are small caps with wide tracking.
- Motion: scroll reveals, marquee drift, and short hover transitions, all disabled under `prefers-reduced-motion: reduce`.
- Mobile: sticky WhatsApp bar at the bottom with safe-area padding, menu overlay with focus trap and Escape, tap targets at 44px or more.

## Accessibility and performance

- One `h1` per page, then `h2` and `h3` in order
- Every image has alt text; decorative layers are `aria-hidden`
- Skip link, visible focus rings in gold, keyboard-operable menu and FAQ
- Current page marked with `aria-current="page"` in both navs
- Two font files, self-hosted and preloaded; images lazy load below the fold; the home hero image is preloaded with `fetchpriority="high"`
- No page carries the full set of images, so each page stays light

## Testing checklist before publishing

1. Open all seven pages and click every nav and footer link; nothing should 404
2. On a phone at 390px wide: the sticky bar must not cover the footer links
3. Tab through each page: focus ring visible on every link, menu button and FAQ row
4. Check the WhatsApp links open with the message already written, including the per-plan links on Pricing
5. Replace the placeholder domain, then run each page through a validator and a link preview checker
