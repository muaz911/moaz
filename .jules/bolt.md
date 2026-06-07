## 2026-06-07 - Replacing Tailwind Play CDN with Static CSS
**Learning:** The Tailwind Play CDN (cdn.tailwindcss.com) is a significant performance bottleneck in static HTML environments, adding at least one large JavaScript request and delaying First Contentful Paint (FCP) by several hundred milliseconds while it processes styles at runtime.
**Action:** Extract the generated CSS using a browser-based tool (like Playwright) and replace the CDN script with a static stylesheet to eliminate runtime overhead and improve FCP.
