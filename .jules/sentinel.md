## 2025-05-14 - Hardening Guest Isolation and IPC Validation
**Vulnerability:** The application used a shared `preload.js` for both the main window and the guest `<webview>`, and lacked validation of the IPC message sender in `main.js`.
**Learning:** Guest web content could potentially access sensitive `electronAPI` methods (like `storeSet` or `saveFile`) if it managed to bypass webview isolation or if the preload was improperly scoped.
**Prevention:** Always verify `event.sender.getType()` in IPC handlers and avoid sharing preloads between trusted and untrusted contexts. Use `textContent` and `JSON.stringify()` for safe UI rendering and script injection.
