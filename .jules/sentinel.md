## 2024-05-22 - Electron IPC and Webview Isolation Hardening
**Vulnerability:** Privileged IPC handlers (like file saving, LLM requests, and store access) were accessible from guest content in `<webview>` tags because the application shared a preload script and lacked sender type validation in the main process.
**Learning:** In Electron, context isolation and `contextBridge` protect the renderer's global scope, but they don't automatically prevent a compromised guest (webview) from sending IPC messages if the bridge is exposed to it. Furthermore, `shell.openExternal` without protocol validation can be abused to execute arbitrary code or access local files.
**Prevention:**
1. Always validate the sender of IPC messages in `main.js` using `event.sender.getType() !== 'webview'`.
2. Isolate webviews by avoiding sharing preload scripts with the main application window.
3. Strictly validate URL protocols (e.g., allow only `http:` and `https:`) before using `shell.openExternal`.
4. Use `textContent` and `createElement` for all user-controlled or external data to prevent XSS, even when the data is expected to be safe.
