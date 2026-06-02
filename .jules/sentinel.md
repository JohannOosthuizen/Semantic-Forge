## 2026-06-02 - [Electron Guest Isolation Bypass]
**Vulnerability:** Guest content in a <webview> could access the same preload script and IPC bridge as the main renderer process if not properly isolated.
**Learning:** Attaching a preload script to a <webview> tag effectively exposes the main application's sensitive APIs to untrusted third-party websites. Additionally, IPC handlers must always validate the sender process to ensure they are only responding to the trusted main window.
**Prevention:** Never use a preload script on a <webview> for untrusted content. Implement a 'validateSender' helper in the main process to check 'event.sender.getType()' for all privileged IPC handlers.
