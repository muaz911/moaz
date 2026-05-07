## 2025-05-14 - [Font Loading Optimization]
**Learning:** Multiple redundant `<link>` tags for Google Fonts and Material Symbols increase the number of network requests and delay the rendering of text. Combining them into a single request and adding `preconnect` hints for `fonts.googleapis.com` and `fonts.gstatic.com` significantly improves the Critical Request Chain.
**Action:** Always check for redundant font links and consolidate them. Add preconnect hints to speed up the connection to font origins.

## 2025-05-14 - [Lazy Loading Images]
**Learning:** Images without `loading="lazy"` are all fetched during the initial page load, competing for bandwidth with critical assets like CSS and JS. Adding `loading="lazy"` to images below the fold improves the Largest Contentful Paint (LCP) and reduces initial data usage.
**Action:** Identify images below the fold and apply `loading="lazy"`.
