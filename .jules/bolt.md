## 2024-05-18 - [Tailwind Play CDN & Redundant Font Requests]
**Learning:** Using the Tailwind Play CDN in production is a significant performance anti-pattern as it compiles CSS at runtime in the browser. Additionally, multiple Google Font links without preconnect hints increase latency.
**Action:** Replace Tailwind Play CDN with static CSS extracted via Playwright and consolidate font requests while adding preconnect hints to minimize FCP.
