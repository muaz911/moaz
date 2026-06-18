## 2026-06-18 - Tailwind Play CDN to Static CSS Extraction
**Learning:** In static HTML environments without a node-based build pipeline, the Tailwind Play CDN is a major FCP bottleneck (rendering blocking JS + runtime style injection). Standard Tailwind CLI tools often fail in restricted environments lacking local package.json/node_modules.
**Action:** Use Playwright to programmatically extract runtime-generated styles from the Play CDN, save to a minified static file, and replace the CDN script. Add a maintenance comment in the HTML to explain the read-only workflow.
