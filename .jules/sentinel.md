## 2026-06-10 - Guest Isolation and IPC Hardening
**Vulnerability:** Guest content in <webview> could potentially access privileged Electron APIs if a preload script was attached, and IPC handlers lacked sender validation, allowing guest content to trigger sensitive operations like file writes or LLM requests.
**Learning:** Electron's <webview> requires explicit isolation. Removing the preload script from the webview and implementing a 'validateSender' check in the main process effectively prevents guest content from spoofing the main window.
**Prevention:** Always use 'validateSender' in IPC handlers to verify that event.sender.getType() is not 'webview'. Use JSON.stringify for safe data injection into guest processes via executeJavaScript.
