## 2025-05-14 - [Tailwind Play CDN Replacement]
**Learning:** Replacing the Tailwind Play CDN with static CSS extracted via Playwright significantly reduces FCP (from ~1.6s to ~280ms) by eliminating runtime JavaScript execution and layout shifts. Consolidating Google Font requests and adding preconnect hints further optimizes asset delivery.
**Action:** Prioritize static CSS extraction for Tailwind in static HTML environments. Ensure a sufficient delay (at least 5s) during extraction to allow the CDN script to fully inject styles.
