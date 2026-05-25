## 2025-05-25 - Consolidate Google Fonts and Material Symbols

**Learning:** Static HTML pages in this repository were making 3 separate HTTP requests for Google Fonts and Material Symbols without resource hints. Consolidating these into a single request and adding `preconnect` hints significantly reduces the network overhead and improves the First Contentful Paint (FCP).

**Action:** Always check for multiple `<link>` tags pointing to `fonts.googleapis.com` and consolidate them into a single query. Add `preconnect` for both `fonts.googleapis.com` and `fonts.gstatic.com` (with `crossorigin`).
