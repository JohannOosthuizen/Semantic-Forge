## 2025-05-30 - IPC Validation and Webview Isolation Patterns
**Vulnerability:** IPC handlers were accessible to all processes, including guest content in the `<webview>`. If guest content was compromised or malicious, it could have triggered sensitive operations (file writes, LLM requests, store access).
**Learning:** Using `event.sender.getType() === 'webview'` in IPC handlers allows for strict enforcement of the security boundary. Furthermore, removing the `preload` script from the `<webview>` tag ensures that guest content has no bridge to internal APIs by default.
**Prevention:** Always implement a `validateSender` helper for privileged IPC handlers and enforce strict webview isolation by avoiding shared preload scripts.
