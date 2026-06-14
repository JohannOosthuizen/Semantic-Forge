## 2025-06-14 - IPC Sender Type Spoofing and Dangerous Protocol Execution
**Vulnerability:** Privileged IPC handlers (file system access, LLM requests) were accessible to guest content in `<webview>` tags. Additionally, `shell.openExternal` lacked protocol validation.
**Learning:** Electron IPC handlers are shared across all renderer processes, including guest content, unless explicitly restricted by checking `event.sender`. `shell.openExternal` can execute arbitrary protocols (e.g., `javascript:`) leading to RCE.
**Prevention:** Always validate `event.sender.getType()` in IPC handlers and strictly allow-list protocols for `shell.openExternal`.
