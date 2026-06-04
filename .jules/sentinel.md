## 2026-06-04 - Insecure IPC via Webview Preload
**Vulnerability:** Guest content in a `<webview>` was given a privileged preload script, exposing sensitive IPC-bridged APIs (file access, LLM requests, store access) to any website loaded in the browser.
**Learning:** Attaching a preload script to a `<webview>` is dangerous as it allows the guest process to communicate via IPC with the main process using the exposed bridge. Electron IPC handlers must always verify the sender's origin and type to ensure they only respond to trusted renderer processes.
**Prevention:** Remove `preload` attributes from `<webview>` tags and implement a `validateSender` check in all `ipcMain` handlers to reject requests where `event.sender.getType() === 'webview'`.
