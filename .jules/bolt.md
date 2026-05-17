## 2024-05-17 - [Static Tailwind Extraction]
**Learning:** In static HTML environments, the Tailwind Play CDN is a major performance bottleneck due to runtime compilation and layout shifts. Extracting the generated CSS into a static file significantly improves load time (eliminating JS execution for styles) and prevents FCP regressions.
**Action:** Use Playwright to load the page with the CDN, wait for compilation, extract the injected style tag, and save to a static CSS file.
