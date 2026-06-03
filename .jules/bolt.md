## 2026-06-03 - [Tailwind Play CDN Replacement in Static HTML]
**Learning:** In a static HTML environment without a build pipeline, replacing the Tailwind Play CDN with a static CSS file generated via Playwright significantly improves FCP by eliminating runtime JS execution. Consolidating internal styles into the same file further centralizes styling.
**Action:** Use Playwright to capture runtime styles and replace performance anti-patterns like the Tailwind Play CDN with static assets to achieve >70% FCP improvements.
