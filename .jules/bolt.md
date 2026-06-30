## 2026-06-30 - Replacing Tailwind Play CDN with Static CSS
**Learning:** In a static HTML environment, the Tailwind Play CDN is a significant performance bottleneck, causing high FCP due to client-side style injection. Replacing it with extracted static CSS and adding `preconnect` hints for Google Fonts can reduce FCP by over 70%.
**Action:** Use Playwright to programmatically extract runtime-generated styles from the Play CDN and replace the script with a static link for production-ready performance.
