## 2025-01-24 - [Static CSS Extraction from Tailwind Play CDN]
**Learning:** Extracting static CSS from Tailwind Play CDN significantly improves FCP (from ~488ms to ~108ms) by eliminating runtime JS execution and extra network requests. However, it requires a maintenance trade-off and surgical application to avoid out-of-scope diffs.
**Action:** Use Playwright to capture injected styles and replace the CDN script only for targeted high-impact pages, ensuring no extra files from the source ZIP are committed.
