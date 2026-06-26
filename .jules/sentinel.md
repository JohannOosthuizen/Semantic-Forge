## 2026-06-26 - Harden Electron IPC and Webview Security
**Vulnerability:** Insecure IPC communication and guest webview context bridge.
**Learning:** Guest content in an Electron `<webview>` can potentially access privileged IPC handlers if a preload script is shared or if the main process does not validate the `event.sender`.
**Prevention:** Always use `contextIsolation` and `sandbox` (where possible), remove preload scripts from guest webviews, and explicitly validate `event.sender.getType() !== 'webview'` in all privileged IPC handlers.
