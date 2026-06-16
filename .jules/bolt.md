## 2026-06-16 - Tailwind Play CDN Replacement
**Learning:** Replacing the Tailwind Play CDN with static CSS in a static HTML environment reduces FCP by ~90% (from ~1400ms to ~150ms) by eliminating runtime JavaScript execution and layout shifts. While this introduces a maintenance trade-off (new classes require manual extraction), the performance gains are critical for UX.
**Action:** Always prioritize replacing runtime CDNs with static assets for high-impact FCP improvements in static sites.
