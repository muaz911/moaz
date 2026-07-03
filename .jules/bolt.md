## 2025-05-15 - Tailwind Play CDN Performance Impact
**Learning:** Using the Tailwind Play CDN in production or performance-critical environments leads to significant First Contentful Paint (FCP) delays (measured ~1452ms in this app) because it parses the DOM and generates styles at runtime. Programmatically extracting the generated CSS via Playwright allows for a static fallback that drastically reduces FCP (measured ~164ms).
**Action:** Always replace Tailwind Play CDN with static CSS or a proper build-time compilation for measurable performance gains in static HTML environments.
