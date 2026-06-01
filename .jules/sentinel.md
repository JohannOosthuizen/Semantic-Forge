## 2026-06-01 - IPC Sender Validation for Webviews
**Vulnerability:** Guest content in `<webview>` can potentially trigger privileged IPC handlers if they are not explicitly restricted to the main process/window.
**Learning:** In Electron, `ipcMain` handlers receive events from both the main window and any guest `<webview>` if `webviewTag` is enabled. Without checking `event.sender.getType()`, the guest content can invoke sensitive APIs (e.g., file system access, LLM requests).
**Prevention:** Implement a `validateSender(event)` helper that checks `event.sender.getType() !== 'webview'` and use it in all privileged IPC handlers.
