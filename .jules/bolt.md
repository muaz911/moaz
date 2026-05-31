## 2026-04-29 - Tailwind Play CDN Replacement in Static HTML
**Learning:** In static HTML environments where no build step is available, the Tailwind Play CDN (`cdn.tailwindcss.com`) acts as a massive performance bottleneck because it generates CSS at runtime, causing a Flash of Unstyled Content (FOUC) and high FCP.
**Action:** Use Playwright to load the page, extract the runtime-generated CSS from the style tags, and save it to a static `tailwind.css` file to eliminate runtime JS processing and improve FCP.

## 2026-04-29 - Surgical Extraction from ZIP
**Learning:** Extracting an entire ZIP archive into the repository results in a massive diff (+N lines) where every file is seen as "new", which can lead to review rejections for "massive scaffolding".
**Action:** Use selective unzipping (e.g., `unzip archive.zip path/to/file`) to only add and modify the specific files being optimized, keeping the diff focused and surgical.
