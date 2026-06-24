## 2025-05-15 - [Electron Security Hardening]
**Vulnerability:** XSS in Prompt List and LLM Output; IPC Spoofing from WebView; Insecure shell.openExternal protocol.
**Learning:** Guest content in <webview> can trigger privileged IPC handlers if sender validation is missing. Even if a preload script is intended for the main window, if it's attached to a <webview>, it exposes APIs to untrusted content.
**Prevention:** Always use validateSender in IPC handlers. Remove preload from <webview> if not strictly needed. Use textContent and pre-wrap CSS for safe rendering of untrusted text.
