## 2024-05-20 - [LCP & Lazy Loading]
**Learning:** Blindly applying `loading="lazy"` to all images can regress LCP if the hero or primary image is lazy-loaded.
**Action:** Always skip the first image or images above-the-fold when automating lazy-loading implementation.

## 2024-05-20 - [Font Request Consolidation]
**Learning:** Multiple separate Google Font links increase HTTP overhead. Consolidating them into a single request with `preconnect` hints significantly improves performance on static sites.
**Action:** Use a single consolidated `css2?family=...` URL and include preconnect hints for `fonts.gstatic.com`.
