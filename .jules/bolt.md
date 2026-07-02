## 2024-07-02 - Tailwind Play CDN Replacement
**Learning:** Replacing the Tailwind Play CDN with static CSS extracted via Playwright drastically reduces First Contentful Paint (FCP) in static environments (from ~1.5s to ~150ms). It also eliminates the need for the browser to download and execute the 100KB+ Play CDN script.
**Action:** Always check for Tailwind Play CDN in static HTML projects and replace with static CSS for significant performance gains. Ensure `rounded-DEFAULT` is mapped to `.rounded` if using the standard Tailwind config.
