## 2026-06-26 - [CRITICAL] Unauthorized IPC Access from Webview
**Vulnerability:** Guest web content loaded in a `<webview>` tag could access privileged Electron APIs (like reading/writing local files and accessing API keys) because the IPC handlers did not validate the sender. Additionally, the `<webview>` was configured with a `preload` script that exposed the main application's internal API bridge.

**Learning:** In Electron, `ipcMain` handlers are shared across all processes. If a `<webview>` is used, it can potentially trigger these handlers if it can find a way to send IPC messages (e.g., through a shared preload script or if `nodeIntegration` is enabled in the guest). `event.sender.getType()` should be used to distinguish between the main renderer window and guest content.

**Prevention:**
1. Always validate the sender of IPC messages in `main.js` using `event.sender.getType()` and block requests from 'webview' unless explicitly required.
2. Avoid using the same `preload` script for the main window and a `<webview>` that loads untrusted content.
3. Use `textContent` instead of `innerHTML` for rendering data from external sources (like LLMs) to prevent XSS.
>>>>>>> REPLACE
