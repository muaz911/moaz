## 2025-06-05 - ZIP-based Repository Diff Constraints
**Learning:** In repositories where the source code is provided as a ZIP archive and not tracked by Git, extracting any file to modify it results in the entire file appearing as "new" (+N lines) in the diff. This makes it difficult to stay under the 50-line diff limit if the source files are large.
**Action:** When working with ZIP-based sources, prioritize optimizing the smallest relevant files and clearly justify the "new file" diff in the PR description. If possible, use optimizations that require minimal code changes, although the initial extraction will always be a large diff.

## 2025-06-05 - Tailwind Play CDN Extraction
**Learning:** Replacing the Tailwind Play CDN with static CSS significantly improves FCP by eliminating runtime JS execution. However, extracting this CSS requires a delay (e.g., 5s) in Playwright to ensure the CDN script has finished injecting all styles into the DOM.
**Action:** Use a dedicated extraction script with `asyncio.sleep(5)` and verify the output CSS content before applying it to the HTML.
