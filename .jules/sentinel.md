## 2025-05-14 - IPC Sender Validation
**Vulnerability:** Privileged IPC handlers were accessible to guest content within `<webview>`.
**Learning:** In Electron, `ipcMain` handlers are shared across the entire process. Without explicitly checking `event.sender.getType()`, guest content (like websites loaded in a `<webview>`) can potentially trigger sensitive actions such as file system access or LLM requests.
**Prevention:** Always use a `validateSender` helper in all IPC handlers to ensure the request originates from the main application window and not from guest content.
