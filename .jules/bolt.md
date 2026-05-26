## 2025-05-14 - Surgical Diff in Zip-based Repos
**Learning:** In repositories where source code is provided as a ZIP archive, unzipping the entire archive into the working directory and then deleting the ZIP file creates a massive, unreviewable diff. This "project dump" violates Bolt's constraint for surgical, targeted optimizations.
**Action:** Always maintain a surgical diff by only unzipping the files needed for identification, and then performing a targeted cleanup to ensure only the optimized files are committed, preserving the original ZIP file if necessary.
