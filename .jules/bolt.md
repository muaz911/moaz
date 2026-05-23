## 2025-05-23 - [Scope Creep and Massive Scaffolding in Performance PRs]
**Learning:** Committing the entire unzipped codebase along with a small optimization is considered "massive scaffolding" and technical debt. A performance-focused agent must be surgical and only commit the optimized files and necessary artifacts.
**Action:** Delete all unmodified files and unzipped directories before final submission, ensuring only the optimized code and its dependencies (like a static CSS file) remain.

## 2025-05-23 - [Inconsistent Optimization Across Large Codebases]
**Learning:** Identifying a performance bottleneck (like Tailwind Play CDN) but only fixing it in one of many files, especially when introducing the other files in the same PR, is viewed as illogical and incomplete.
**Action:** Focus on a single, high-impact file for the optimization and remove all other unrelated files to keep the PR focused and surgical.
