## 2026-07-01 - Optimize FCP and requests for Dashboard
**Learning:** Replacing Tailwind Play CDN with static CSS significantly reduces FCP (from ~1444ms to ~100ms) and network requests. Programmatic extraction via Playwright is necessary to capture all runtime-generated styles, including those from custom configuration and Material Symbols.
**Action:** Use Playwright to extract static CSS in static HTML environments to eliminate runtime JS execution and layout shifts. Always include maintenance comments to justify the trade-off between performance and DX.
