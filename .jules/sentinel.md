## 2026-05-09 - Shared Preload Script Vulnerability in Webview
**Vulnerability:** The <webview> tag was using the same preload.js script as the main window, exposing internal Electron APIs to untrusted guest content.
**Learning:** Guest content in <webview> should never have access to internal IPC channels or APIs exposed via contextBridge unless strictly necessary and isolated.
**Prevention:** Use a separate, limited preload script for webviews or omit it entirely if the guest content does not require custom host-level integration.
