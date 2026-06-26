## 2025-05-14 - [Static Tailwind CSS Extraction]
**Learning:** In static HTML environments, replacing the Tailwind Play CDN with static CSS significantly improves FCP (from ~684ms to ~152ms). Programmatic extraction using Playwright is reliable when standard build tools are missing. Adding `preconnect` hints for `fonts.gstatic.com` is only valid after verifying actual network usage.
**Action:** Use Playwright to extract runtime styles and verify font domains before preconnecting in future static HTML optimizations.
