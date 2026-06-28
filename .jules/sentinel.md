## 2026-06-26 - Privileged IPC Access from Webview and XSS in LLM Output

**Vulnerability:** The `<webview>` tag was configured with a `preload` script that exposed privileged `electronAPI` (file system access, store access, LLM requests) to guest web content. Additionally, LLM responses were rendered using `innerHTML`, allowing for Cross-Site Scripting (XSS) if the LLM output contained malicious scripts.

**Learning:** Privileged IPC handlers in Electron are shared across the entire process. Without explicit `event.sender.getType()` validation in `main.js`, any process (including a webview) that can send IPC messages can trigger these handlers. Furthermore, relying on `innerHTML` for AI-generated content is a significant XSS risk as the content is inherently untrusted.

**Prevention:**
1. Always validate the sender of IPC messages in the main process using `event.sender.getType()` or by checking the sender's frame origin.
2. Avoid using `preload` scripts for `<webview>` unless absolutely necessary, and never reuse the same preload script as the main window.
3. Use `textContent` instead of `innerHTML` for rendering untrusted content. Use CSS `white-space: pre-wrap` if formatting like newlines needs to be preserved.
4. Use `JSON.stringify` to safely serialize data when injecting scripts into a webview via `executeJavaScript`.
