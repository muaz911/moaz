## 2024-10-15 - [Regex-based Lazy Loading Hazard]
**Learning:** Using `string.replace(old, new, 1)` to add attributes to HTML tags is dangerous if multiple tags are identical. If the first tag (intended to be skipped) is identical to a subsequent one, the skip will fail and the above-the-fold image will be lazily loaded.
**Action:** Use a regex `sub` with a counter in the replacement function to reliably target specific occurrences of a pattern.

## 2024-10-15 - [Consolidating Google Font Requests]
**Learning:** Multiple `<link>` tags for different Google Fonts or Material Symbols increase HTTP overhead. Combining them into a single `css2?family=...` request reduces latency. Adding `preconnect` hints for `fonts.googleapis.com` and `fonts.gstatic.com` (with `crossorigin`) further improves connection speed.
**Action:** Always check for redundant font links and consolidate them while adding resource hints.
