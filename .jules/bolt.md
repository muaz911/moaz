# Bolt's Journal - Critical Learnings

## 2025-05-15 - Font Consolidation and Resource Hints
**Learning:** Multiple `<link>` tags for Google Fonts and Material Symbols can be consolidated into a single request to reduce HTTP overhead. Adding `preconnect` hints for `fonts.googleapis.com` and `fonts.gstatic.com` further reduces connection latency.
**Action:** Always check for redundant font links and missing resource hints in static HTML projects.
