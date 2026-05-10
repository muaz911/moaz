## 2025-05-15 - [PR Noise Reduction after Unzipping]
**Learning:** Unzipping a full project archive and committing all contents (including binary screenshots) alongside a specific optimization can lead to "noisy" and difficult-to-review PRs.
**Action:** Always delete redundant binary artifacts (like `screen.png`) and temporary utility scripts before submission to keep the PR focused on the actual code improvements.
