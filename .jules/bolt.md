## 2026-04-29 - Tailwind Play CDN Replacement Strategy
**Learning:** In static HTML environments provided via ZIP archives without a build pipeline, replacing the Tailwind Play CDN with static CSS significantly improves FCP (from ~1400ms to <100ms).
**Action:** Use Playwright to programmatically extract runtime-generated CSS, but ensure all utility scripts, binary screenshots, and temporary artifacts are deleted before submission to keep the PR focused on the optimized assets.
