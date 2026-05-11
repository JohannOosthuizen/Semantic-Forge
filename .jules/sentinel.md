## 2025-05-11 - Webview Preload Exposure and XSS
**Vulnerability:** The `<webview>` tag used the same preload script as the main window, potentially exposing internal Electron APIs to untrusted guest content. Additionally, LLM-generated content and user settings were rendered using `innerHTML`.
**Learning:** Shared preload scripts between host and guest can lead to privilege escalation if guest content bypasses isolation. Using `innerHTML` for AI responses or user input is a classic XSS vector.
**Prevention:** Isolate guest content from internal APIs. Use `textContent` and CSS (`white-space: pre-wrap`) for rendering text content safely. Validate IPC inputs, especially those used for shell operations.
