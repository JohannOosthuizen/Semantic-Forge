## 2025-05-29 - [CRITICAL] Arbitrary File Write via IPC
**Vulnerability:** The `save-file` IPC handler allowed the renderer process to write content to any arbitrary file path on the system without validation.
**Learning:** In Electron apps, exposing a file system write API directly to the renderer is dangerous, especially when `webviewTag` is enabled, as guest content might attempt to trigger these IPC calls.
**Prevention:** Always validate the IPC sender using `event.sender.getType()` and implement a "capability" pattern where only paths explicitly authorized by the user (e.g., via `showSaveDialog`) are allowed for write operations.
