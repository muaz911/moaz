## 2025-05-14 - [Tailwind Play CDN Optimization in ZIP-based Repos]
**Learning:** In repositories where the source is a ZIP archive and no build system (like Vite or Tailwind CLI) is present, replacing the Tailwind Play CDN with static CSS extracted via Playwright is a viable way to improve FCP, but it must be done carefully to avoid committing out-of-scope files from the archive. Cleanliness and portability are critical to reviewers.
**Action:** Always delete unzipped files that are not part of the optimization and ensure any automation scripts use relative paths.
