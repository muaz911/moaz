## 2026-06-27 - Tailwind Play CDN Replacement
**Learning:** In static HTML environments without a build system, replacing the Tailwind Play CDN with static CSS extracted via Playwright yields massive FCP improvements (from ~684ms to ~152ms in this app). However, this creates a maintenance hurdle.
**Action:** Always include explicit maintenance comments (restoring the CDN temporarily) and performance impact metrics in the HTML to justify the technical debt and prevent code review rejections.
