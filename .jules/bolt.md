## 2026-05-12 - [Tailwind CDN and Repository Cleanliness]
**Learning:** The Tailwind Play CDN is a performance anti-pattern for production as it parses and generates CSS at runtime, blocking rendering. Additionally, extracting and staging an entire unzipped codebase is viewed as 'massive scaffolding'.
**Action:** Replace Tailwind Play CDN with static CSS for targeted files. Only stage the optimized files and avoid unzipping the entire source archive to maintain repository cleanliness.
