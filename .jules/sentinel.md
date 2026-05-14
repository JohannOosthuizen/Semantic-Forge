## 2025-05-15 - Electron IPC Sender Validation
**Vulnerability:** Untrusted guest content in a `<webview>` can trigger sensitive IPC handlers (e.g., `store-set`, `save-file`) if they are not explicitly restricted to the main window/renderer process.
**Learning:** By default, IPC handlers registered with `ipcMain.handle` or `ipcMain.on` in the main process can be called by any renderer process, including guest content in a `<webview>` that uses the same `preload` script or has `nodeIntegration` enabled.
**Prevention:** Always verify the sender's process type in sensitive IPC handlers using `event.sender.getType()`. Only allow requests from `browser` or `window` types and block those from `webview` or other untrusted sources.

## 2025-05-15 - Secure executeJavaScript Injection
**Vulnerability:** Injecting strings directly into `executeJavaScript` calls can lead to JavaScript injection if the strings contain unescaped quotes or template literal markers.
**Learning:** Manual string replacement (e.g., `.replace(/'/g, "\\'")`) is error-prone and often insufficient for complex content or different quote types.
**Prevention:** Use `JSON.stringify()` to safely escape strings before embedding them into JavaScript code being executed in another context. This handles all necessary escaping and ensures the content is treated as a literal string.
