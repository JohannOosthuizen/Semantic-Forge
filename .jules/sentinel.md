## 2025-05-14 - Electron Webview Privilege Escalation & IPC Hardening
**Vulnerability:** The application used a `<webview>` tag with a `preload` script, which allowed guest web content to access privileged Electron APIs. Additionally, IPC handlers in the main process did not validate the sender, allowing malicious guest content to trigger sensitive actions like file system writes, store modifications, and LLM requests.

**Learning:** Electron's `<webview>` is a powerful but dangerous tool. If a `preload` script is attached, it runs in the same context as the guest page but has access to Node.js/Electron APIs. Even without a preload script, IPC handlers are globally available in the main process and will respond to any renderer, including guest webviews, unless explicitly checked.

**Prevention:**
1. Avoid using `preload` on `<webview>` tags for untrusted content.
2. Implement a `validateSender` helper in the main process that checks `event.sender.getType()`. Reject any IPC messages where the type is `'webview'`.
3. Always validate URL protocols (e.g., strictly `http:` and `https:`) before using `shell.openExternal`.
4. Use `textContent` instead of `innerHTML` for rendering any user-controlled or external data (like LLM responses).
5. Use `JSON.stringify()` when injecting data into webviews via `executeJavaScript` to prevent string breakout and script injection.
