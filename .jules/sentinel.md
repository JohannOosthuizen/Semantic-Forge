## 2025-04-26 - Secure IPC and Injection Patterns
**Vulnerability:** Potential XSS via `innerHTML` and arbitrary code execution through `webview.executeJavaScript` and `shell.openExternal`.
**Learning:** Fragile regex-based escaping (e.g., `.replace(/'/g, "\\'")`) for string injection into `executeJavaScript` is insecure. `JSON.stringify()` provides a robust, built-in way to safely escape strings for injection into JS contexts.
**Prevention:**
- Always use `textContent` instead of `innerHTML` for untrusted or AI-generated content.
- Use `JSON.stringify()` to escape variables being injected into template strings for `executeJavaScript`.
- Validate protocols (allow only `http:`/`https:`) before using `shell.openExternal`.
- Assign unique IDs to injected elements (like `<style>`) to prevent resource accumulation.
