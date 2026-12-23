GONGPE STATIC WEBSITE STARTER
=============================

This ZIP contains a responsive, multi-page static website concept for Gongpe.

STRUCTURE
- index.html                  Corporate homepage
- ventures/index.html         Venture Development overview
- ventures/1pana.html         1Pana venture profile template
- ventures/nepalventure.html NepalVenture profile template
- ventures/audit-assist.html Audit Assist profile template
- businesses/index.html      Business Operations page
- investments/index.html     Investments & Partnerships page
- advisory/index.html        Business Advisory & Support page
- contact.html               Contact page
- assets/styles.css          Shared responsive design system
- assets/site.js             Small mobile navigation and footer year script

HOW TO PREVIEW
Open index.html in a browser. For best results, serve the folder using a local static server
because the navigation uses root-relative paths (for example /assets/styles.css).

For example, from this folder:
  python -m http.server 8000
Then open:
  http://localhost:8000

BEFORE PUBLISHING
1. Replace the venture profile placeholder copy with approved, accurate descriptions.
2. Add official Gongpe contact details.
3. Add real project, business and investment profiles only when information is approved for publication.
4. Confirm legal entity descriptions and any statements about ownership, status or services.
5. Consider replacing the text wordmark with the approved Gongpe logo assets.
6. The Google Fonts import requires an internet connection; the site falls back to system sans-serif fonts.

This is a static front-end prototype. It has no CMS, backend, forms processing, analytics or database.
