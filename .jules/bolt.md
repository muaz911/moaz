## 2025-05-15 - Replacing Tailwind Play CDN with Static CSS
**Learning:** Replacing the Tailwind Play CDN with static CSS extraction significantly improves First Contentful Paint (FCP) from ~1.5s to <200ms in static HTML environments. This eliminates runtime JavaScript execution and multiple network requests for the CDN and its dependencies.
**Action:** Always prioritize static CSS extraction over the Tailwind Play CDN for production-ready static sites. Use Playwright to capture the generated styles and provide preconnect hints for external assets like Google Fonts.
