## 2025-05-23 - IPC and File System Hardening
**Vulnerability:** IPC handlers allowed any process (including untrusted webviews) to trigger sensitive actions like reading from/writing to the store, opening arbitrary URLs, and performing LLM requests. Additionally, the `save-file` handler allowed arbitrary file writes by accepting absolute paths from the renderer.
**Learning:** Even with `contextIsolation`, guest content in `<webview>` tags can potentially send IPC messages if not properly restricted. The `event.sender.getType()` check is essential to distinguish between the main window and guest content. Furthermore, the renderer should never be trusted with absolute file paths; the main process must authorize specific paths (e.g., via a native dialog).
**Prevention:**
1. Use `validateSender` in all IPC handlers to ensure they originate from the main application window.
2. Implement a path authorization mechanism where the main process tracks paths selected via `dialog.showSaveDialog` and only allows writes to those specific paths.
3. Sanitize error messages to avoid leaking internal implementation details like file paths or stack traces.
