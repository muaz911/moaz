## 2024-05-22 - Replacing Tailwind Play CDN with Static CSS
**Learning:** Replacing the Tailwind Play CDN with static CSS generated via Playwright significantly reduces First Contentful Paint (FCP) in static HTML environments, but also requires manual CSS updates if new utility classes are added.
**Action:** Always include a maintenance comment in the HTML explaining the trade-off and how to update styles when using static CSS extraction.
