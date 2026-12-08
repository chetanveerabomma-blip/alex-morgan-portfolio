# Personal Portfolio Website (Semantic HTML5, WCAG 2.1 AA & SEO)

A minimal, multi-page personal portfolio built with plain HTML5, CSS3 (bento CSS Grid with automatic light/dark mode), and minimal vanilla JavaScript. Designed with zero build step to achieve **100 on Lighthouse Accessibility and SEO**.

## Folder Structure

```text
/
├── index.html          # Home: hero, bio, featured projects bento grid, CTA, JSON-LD Person schema
├── about.html          # About: background, principles, skills, experience timeline, education
├── projects.html       # Projects: project catalog with tech tags and descriptive links
├── contact.html        # Contact: accessible form with inline validation + direct contact details
├── css/
│   └── style.css       # Bento grid, rem typography, WCAG AA contrast, prefers-color-scheme, reduced motion
├── js/
│   └── main.js         # Progressive enhancement for accessible contact form validation
├── images/             # Descriptive SVG/PNG assets with explicit width/height attributes
├── robots.txt          # Search engine crawl rules + sitemap location
├── sitemap.xml         # XML sitemap for all four pages
└── README.md
```

## How to Customize Your Details

Every editable placeholder section is marked with `<!-- CUSTOMIZE: ... -->` comments in the HTML files (and `CUSTOMIZE:` comments in `robots.txt`, `sitemap.xml`, and `js/main.js`). Search for `CUSTOMIZE` or `Alex Morgan` / `alexmorgan.example.com` across the project to replace everything cleanly:

| Detail | Files to Update |
| --- | --- |
| **Your Name & Role** | `index.html`, `about.html`, `projects.html`, `contact.html` (brand link, `<title>`, headings, footer, JSON-LD) |
| **Domain & Canonical URLs** | `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image` in all 4 HTML files + `robots.txt` + `sitemap.xml` |
| **Bio, Principles & Availability** | `index.html` (hero + bio + status `<aside>`) and `about.html` (background + working principles) |
| **Skills, Experience & Education** | `about.html` (`#skills-heading`, `#experience-heading`, `#education-heading`) |
| **Projects & Repo/Demo Links** | `index.html` (featured projects) and `projects.html` (full project cards) |
| **Email, Location & Social Links** | `contact.html`, `<address>` in all 4 footers, and `sameAs` / `email` in `index.html` JSON-LD |
| **Images & OG Preview** | Replace files in `images/` keeping descriptive filenames and updating `alt`, `width`, and `height` attributes |
| **Live Contact Form Backend** | `js/main.js` (replace the demo confirmation block with a `fetch()` call to Formspree, Netlify Forms, or your API) |

## How to Run Locally

Because there is no build step, serve the folder with any static HTTP server:

### Option 1: Python (built-in)

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

### Option 2: Node.js (`npx serve`)

```bash
npx serve .
```

## Accessibility Checklist (WCAG 2.1 AA)

- [x] `<html lang="en">`, `<!DOCTYPE html>`, UTF-8 charset, and responsive viewport meta tag on every page.
- [x] Exactly one `<main id="main-content">` and one `<h1>` per page with logical `h1 > h2 > h3` hierarchy.
- [x] Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`/`<figcaption>`, `<time>`, `<address>`).
- [x] "Skip to main content" link as the first focusable element on every page.
- [x] `aria-label` on `<nav>` landmarks (`Primary navigation`, `Footer navigation`) and `aria-current="page"` on active links.
- [x] `aria-labelledby` connecting every `<section>` to its heading.
- [x] Contrast >= 4.5:1 for text and >= 3:1 for UI components in both light and `@media (prefers-color-scheme: dark)` themes.
- [x] Non-color indicators for links (underlines), active navigation (bold + border), required fields (`(required)` text), and errors (`Error:` prefix + border).
- [x] Touch targets >= 44x44px (`min-height: 2.75rem`) with generous spacing.
- [x] Visible `:focus-visible` outline (`3px solid`, `outline-offset: 3px`) across all interactive elements.
- [x] Responsive from `320px` upward with zero horizontal scroll; `rem` units supporting 200% text resize.
- [x] `@media (prefers-reduced-motion: reduce)` respected; zero auto-playing animations.
- [x] Accessible contact form with `<fieldset>`/`<legend>`, `<label for>`, `autocomplete`, `required`, `aria-describedby`, `aria-invalid`, and `aria-live="polite"` status summary.

## SEO Checklist

- [x] Unique `<title>` and `<meta name="description">` (under 160 characters) on every page.
- [x] `<link rel="canonical">`, Open Graph (`og:*`), and Twitter Card (`twitter:*`) tags on every page.
- [x] JSON-LD `Person` structured data on `index.html`.
- [x] `robots.txt` and `sitemap.xml` present at root.
- [x] Descriptive link text (no "click here" or ambiguous labels) and descriptive image filenames/`alt` attributes.
- [x] Explicit `width` and `height` attributes on all `<img>` tags, with `loading="lazy"` on below-the-fold images.

## How to Verify with Lighthouse

1. Start the local server (`python -m http.server 8080`).
2. Run Lighthouse in Chrome DevTools (**Inspect -> Lighthouse -> Accessibility & SEO**) or via CLI:

```bash
npx lighthouse http://localhost:8080/index.html --only-categories=accessibility,seo --view
npx lighthouse http://localhost:8080/about.html --only-categories=accessibility,seo
npx lighthouse http://localhost:8080/projects.html --only-categories=accessibility,seo
npx lighthouse http://localhost:8080/contact.html --only-categories=accessibility,seo
```
