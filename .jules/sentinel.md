## 2026-06-23 - [Privileged IPC Access from Webview]
**Vulnerability:** Guest content in a `<webview>` could access privileged Electron APIs (like file system access or LLM requests) because the same preload script was shared and IPC handlers did not validate the sender.
**Learning:** Electron's IPC handlers are shared across the process. Without checking `event.sender.getType()`, any renderer (including a webview if it has a preload) can trigger them.
**Prevention:** Always validate the sender in IPC handlers and avoid giving webviews preload scripts that expose sensitive APIs.
