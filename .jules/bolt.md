## 2025-05-14 - [Surgical Diffs in ZIP-based Repositories]
**Learning:** When a repository's source code is provided as a ZIP archive, unzipping the entire contents into the workspace and leaving them there for review is perceived as "massive scaffolding".
**Action:** Unzip to identify bottlenecks and verify changes, but perform a targeted cleanup before submission, deleting all unmodified files and directories to ensure only optimized code is committed.

## 2025-05-14 - [Font Consolidation Metrics]
**Learning:** Consolidating multiple Google Font requests and adding preconnect hints significantly reduces the critical request chain depth.
**Action:** Always include specific metrics like HTTP request reduction and estimated FCP gains in both code comments and PR descriptions.
