## 2026-05-06 - [Font Loading Optimization]
**Learning:** Consolidating multiple Google Font and Material Symbols requests into a single `<link>` tag and adding `preconnect` resource hints for `fonts.googleapis.com` and `fonts.gstatic.com` significantly reduces the number of HTTP requests and DNS/TCP/TLS handshake overhead. This leads to faster font discovery and rendering, improving First Contentful Paint (FCP) and preventing Layout Shift.
**Action:** Always check for redundant font links and missing preconnect hints in static HTML files to ensure optimal asset loading.
