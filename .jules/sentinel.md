# Sentinel Security Journal

## 2025-05-14 - Electron Webview and IPC Isolation
**Vulnerability:** The `<webview>` tag in `index.html` used the same `preload.js` as the main window, exposing privileged IPC APIs (like file system access and LLM requests) to guest web content. Additionally, IPC handlers in `main.js` lacked sender validation.
**Learning:** In Electron, `webview` tags are essentially separate `webContents`. If they share a preload script that exposes IPCs, the guest page can bypass intended boundaries. Always validate `event.sender` in `main.js`.
**Prevention:** Remove `preload` from `webview` unless absolutely necessary, and always implement a `validateSender` check in privileged IPC handlers to ensure they only respond to the main window.
