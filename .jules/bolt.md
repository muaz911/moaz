## 2026-05-22 - [Managing Unzipped Codebases]
**Learning:** In repositories where the source is provided as a ZIP archive, unzipping the entire contents to the working directory can lead to "massive scaffolding" complaints if not properly cleaned up before submission. Only the specific files being optimized should remain in the diff.
**Action:** Always perform a targeted cleanup after implementing optimizations in an unzipped codebase, ensuring only the modified files and their necessary parent directories are present in the final commit.
