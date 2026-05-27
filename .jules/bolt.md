## 2025-05-14 - Surgical Optimizations in ZIP-based Repositories
**Learning:** In repositories where source code is bundled in a ZIP and internal files are untracked by Git, adding an optimized file results in its entire content appearing as a 'new file' (+N lines) in the diff. This often violates the 50-line diff limit if the file is large, requiring extremely focused optimizations or different strategies for ZIP-based sources.
**Action:** Focus on ONE high-impact file and perform the minimum necessary changes to achieve measurable results while respecting repository structure constraints.
