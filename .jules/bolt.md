## 2025-06-23 - [Tailwind Play CDN to Static CSS]
**Learning:** Replacing the Tailwind Play CDN with static CSS significantly improves FCP by eliminating runtime JavaScript execution for style generation. In this static HTML environment, the improvement was ~88% (from 1548ms to 184ms).
**Action:** Always check for Tailwind Play CDN in static HTML projects and prioritize its replacement with extracted static CSS for a high-impact performance boost. Use Playwright to automate the extraction of runtime-generated styles.
