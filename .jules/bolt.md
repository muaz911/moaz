## 2025-05-14 - Escaping newlines in Playwright evaluate
**Learning:** When using `page.evaluate` in Python to join strings with a newline (e.g., `.join('\n')`), the backslash must be escaped twice (e.g., `.join('\\n')`) to avoid JavaScript syntax errors.
**Action:** Always use double-escaped backslashes in multi-line strings passed to `evaluate`.
