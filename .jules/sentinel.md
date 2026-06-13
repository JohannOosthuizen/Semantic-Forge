# Sentinel's Journal

## 2025-05-23 - Electron IPC and XSS Hardening
**Vulnerability:** Privileged IPC handlers were accessible from guest content in a `<webview>`, and user-defined/LLM content was rendered using `innerHTML`.
**Learning:** In Electron, all IPC handlers are shared. If a `<webview>` has a preload script or if it can somehow trigger IPC, it can access any handler. Also, `innerHTML` is a major XSS sink when dealing with AI-generated or user-inputted content.
**Prevention:** Always use `validateSender` to check `event.sender.getType()` in IPC handlers. Prefer `textContent` and `createElement` over `innerHTML`. Use CSS like `white-space: pre-wrap` to preserve formatting safely.
