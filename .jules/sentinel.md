## 2026-06-26 - [High] IPC Sender Validation and Webview Isolation
**Vulnerability:** Privileged IPC handlers in Electron were accessible to guest content in `<webview>` tags, allowing potentially malicious web pages to trigger file system operations, access application settings, and make LLM requests.
**Learning:** By default, Electron's IPC handlers are shared across the process. Without explicit sender validation, any frame (including those in a webview) can send IPC messages to the main process.
**Prevention:** Use `event.sender.getType()` in all IPC handlers to verify that the sender is 'browser' (the main window) and not 'webview'. Additionally, remove `preload` scripts from `<webview>` unless absolutely necessary for guest-to-main communication.
