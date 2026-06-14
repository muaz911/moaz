
## 2024-05-15 - Replace Tailwind Play CDN with static CSS
**Learning:** Using the Tailwind Play CDN in a static HTML environment results in a significant FCP delay (~1.4s) due to client-side CSS generation. Extracting the generated CSS into a static file and using resource hints like preconnect for fonts can reduce FCP to <150ms.
**Action:** Always prioritize replacing the Tailwind Play CDN with static CSS for static HTML projects to ensure optimal load times.
