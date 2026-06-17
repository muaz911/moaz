## 2026-04-29 - Tailwind Play CDN Replacement in Static HTML
**Learning:** Replacing the Tailwind Play CDN with static CSS generated at runtime via Playwright significantly reduces First Contentful Paint (FCP) by eliminating the client-side compilation step and reduces network requests.
**Action:** For static HTML projects using Tailwind Play CDN, use Playwright to extract the final CSS and serve it as a static asset to optimize FCP.
