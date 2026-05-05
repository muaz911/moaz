## 2025-05-14 - Resource Loading Optimization in Static HTML
**Learning:** Consolidating multiple Google Font requests into a single link and adding preconnect hints for fonts.googleapis.com and fonts.gstatic.com significantly reduces connection latency and improves perceived performance in static HTML files that rely on CDN-delivered assets.
**Action:** Always check for redundant font links and missing preconnect hints in projects using Google Fonts.
