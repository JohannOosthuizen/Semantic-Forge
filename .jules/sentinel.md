## 2024-05-22 - IPC Sender Validation and Safe Script Injection

**Vulnerability:** IPC handlers were accessible to guest content in the `<webview>`, and dynamic content was injected into the guest using string interpolation without escaping.

**Learning:** Electron `<webview>` guests can trigger IPC messages if not explicitly blocked in the main process. Using `${var}` in `executeJavaScript` is dangerous as it allows for command injection within the guest context.

**Prevention:** Always use `event.sender.getType()` to validate IPC senders. Use `JSON.stringify()` to safely escape variables before injecting them into scripts for `executeJavaScript`. Prefer `textContent` over `innerHTML` in the renderer process.
