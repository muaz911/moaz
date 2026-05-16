## 2025-01-24 - [Avoid Repository-wide Restructuring in Surgical Optimizations]
**Learning:** Unzipping a project and committing all files can lead to massive PRs that obscure surgical optimizations. Optimizations must be surgical and target specific files to stay within the 50-line limit and maintain a clean diff.
**Action:** Use targeted diffs (like `replace_with_git_merge_diff`) and only include files that are directly related to the performance optimization.

## 2025-01-24 - [Google Font Consolidation and Preconnect Hints]
**Learning:** Multiple separate `<link>` tags for Google Fonts increase HTTP requests and DNS/TCP/TLS connection overhead. Consolidating them into a single URL and adding `preconnect` hints for `fonts.googleapis.com` and `fonts.gstatic.com` (with `crossorigin`) reduces First Contentful Paint (FCP).
**Action:** Consolidate multiple font links and add resource hints to improve load performance.
