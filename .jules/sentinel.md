## 2025-05-14 - IPC Sender Validation and Webview Isolation
**Vulnerability:** Privileged IPC handlers (filesystem, LLM, store) were accessible to guest content in `<webview>` because `event.sender` was not validated and the webview shared the main window's preload script.
**Learning:** In Electron, `ipcMain` handlers are shared across all processes. Without explicit `event.sender` checks, a `<webview>` guest can trigger any IPC action registered in the main process.
**Prevention:** Always validate `event.sender.getType() !== 'webview'` in privileged IPC handlers and avoid using preloads with sensitive APIs for guest content.
