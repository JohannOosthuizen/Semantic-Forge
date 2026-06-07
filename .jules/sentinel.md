## 2025-05-14 - Guest Content Isolation Bypass in Webview
**Vulnerability:** Guest content in the `<webview>` tag had access to the privileged `window.electronAPI` bridge because it shared the same preload script as the main window, and IPC handlers lacked sender validation.
**Learning:** In Electron, providing a preload script to a `<webview>` effectively exposes that script's environment to untrusted guest content. If that script exposes an IPC bridge, the guest can call any handler in the main process.
**Prevention:** Avoid using preload scripts for untrusted guest content. If a bridge is required, implement strict `event.sender.getType()` and `event.sender.getURL()` validation in the main process for all IPC handlers to ensure they only respond to authorized origins.
