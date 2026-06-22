## 2025-06-22 - Static Tailwind CSS Extraction for FCP
**Learning:** Replacing the Tailwind Play CDN with static CSS extracted via Playwright significantly reduces FCP (from ~700ms to ~200ms) by eliminating runtime JavaScript execution and DOM parsing. Adding preconnect hints for Google Fonts provides additional wins on the critical path.
**Action:** Always prefer static CSS over the Play CDN in production-like static HTML environments. Ensure temporary profiling and extraction scripts are deleted before submission to avoid repository pollution.
