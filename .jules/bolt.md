## 2025-05-14 - [Google Font Consolidation Pattern]
**Learning:** Consolidating multiple Google Font requests into a single `<link>` tag and adding `preconnect` hints for `fonts.googleapis.com` and `fonts.gstatic.com` significantly reduces the number of round-trips and connection latency for external resources.
**Action:** When a page has multiple font links, merge them into one and add preconnect hints to the `<head>`.
