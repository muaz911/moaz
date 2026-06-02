## 2025-06-02 - Replacing Tailwind Play CDN with Static CSS
**Learning:** In static HTML projects using Tailwind Play CDN, First Contentful Paint (FCP) is significantly delayed (often >1s) because the browser must download the 100KB+ Tailwind runtime script, execute it, scan the DOM, and then inject generated styles.
**Action:** Use Playwright to extract the generated runtime CSS and replace the CDN script with a static `<link rel="stylesheet">`. This can reduce FCP by ~90% (e.g., from ~1000ms to ~110ms in this project).
