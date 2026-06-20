# Sentinel's Security Journal

## 2025-05-13 - Electron IPC Sender Validation and Webview Isolation
**Vulnerability:** Privileged IPC handlers in the main process were accessible to guest content in `<webview>` tags, potentially allowing external websites to trigger file system operations, LLM requests, and session restoration.
**Learning:** In Electron, `ipcMain` handlers are shared process-wide by default. Without explicit `event.sender.getType()` validation, any guest content (even with `nodeIntegration: false`) can send IPC messages if they can guess the channel names.
**Prevention:** Always implement a `validateSender` check in all `ipcMain` handlers to ensure `event.sender` is not a `webview`. Additionally, avoid using the `preload` attribute on `<webview>` for guest content unless absolutely necessary, and strictly validate all inputs (like URLs and file paths) in the main process.
