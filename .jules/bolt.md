## 2024-04-30 - Eliminating Tailwind Play CDN Runtime Overhead
**Learning:** The Tailwind Play CDN is convenient but incurs a massive performance penalty (~1500ms FCP) due to runtime JavaScript execution and asset fetching. Static extraction via Playwright reduces FCP by ~90% (~150ms).
**Action:** In static HTML environments, prioritize replacing the Play CDN with extracted static CSS for the highest performance impact.
