## 2025-05-14 - Security Hardening of IPC Handlers and UI

**Vulnerability:** Privileged IPC handlers were accessible to guest content within `<webview>` tags because `preload.js` was shared and no sender validation was performed in the main process. Additionally, several UI components used `innerHTML` to render LLM responses and user-defined prompts, leading to XSS risks.

**Learning:** In Electron, IPC handlers are shared across all processes. If a `<webview>` has a `preload` script that exposes `ipcRenderer`, or if guest content can somehow trigger IPC, it can perform privileged actions (like file system writes) if the main process doesn't validate `event.sender`.

**Prevention:**
1. Always validate the sender of IPC messages using `event.sender.getType()`.
2. Avoid sharing preload scripts between the main window and guest content in `<webview>`.
3. Use `textContent` instead of `innerHTML` for rendering any content that may contain user-controlled or LLM-generated data.
4. Use `JSON.stringify` to safely escape strings injected into webviews via `executeJavaScript`.
