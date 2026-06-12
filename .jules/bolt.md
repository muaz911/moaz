## 2025-06-12 - Tailwind Play CDN Replacement
**Learning:** Replacing the Tailwind Play CDN with static CSS extracted via Playwright yielded a ~92% reduction in First Contentful Paint (from ~1560ms to ~112ms) in a static HTML environment. This eliminates the latency of fetching the 100KB+ Play CDN script and the overhead of runtime CSS generation.
**Action:** Always prioritize replacing Tailwind Play CDN with static CSS in static HTML projects to achieve immediate and significant FCP gains.
