## 2026-05-28 - Consolidating Google Font requests and adding preconnect hints

**Learning:** Redundant Google Font links (multiple tags for the same or different families) increase the number of HTTP requests and delay the First Contentful Paint. Consolidating them into a single `<link>` tag and adding `preconnect` hints for `fonts.googleapis.com` and `fonts.gstatic.com` significantly reduces the overhead of establishing connections and fetching font metadata.

**Action:** Always check for multiple Google Font `<link>` tags and consolidate them. Ensure `preconnect` hints are placed before the stylesheet links to maximize their effectiveness in reducing connection latency.
