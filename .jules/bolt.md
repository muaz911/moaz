## 2025-05-14 - [Static Tailwind CSS Extraction]
**Learning:** Replacing the Tailwind Play CDN with static CSS extracted via Playwright eliminates runtime JavaScript execution and prevents Flash of Unstyled Content (FOUC). This significantly improves First Contentful Paint (FCP) and Cumulative Layout Shift (CLS) in static HTML environments.
**Action:** In static environments without a build step, use Playwright to load the page, wait for Play CDN to inject styles, and extract the generated CSS into a static file.
