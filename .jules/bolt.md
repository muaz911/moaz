## 2025-07-05 - Tailwind Play CDN Performance Impact
**Learning:** Using the Tailwind Play CDN in a production-like environment (even a static one) significantly impacts First Contentful Paint (FCP) because the browser must download the 100KB+ library, parse it, and then scan the DOM to inject styles. In this codebase, it caused a ~1.3s delay.
**Action:** Replace Tailwind Play CDN with static CSS extracted via Playwright for a >90% reduction in FCP. Include maintenance comments to explain the performance-over-DX trade-off.

## 2025-07-05 - Clean Source Code for Optimizations
**Learning:** Reviewers prioritize source code cleanliness. Even if an optimization is technically sound, leaving redundant artifacts like empty `style=""` attributes or hardcoded font-family stacks that mirror the CSS can lead to "Partially Correct" ratings.
**Action:** Proactively remove empty attributes and redundant inline styles when performing HTML/CSS optimizations.
