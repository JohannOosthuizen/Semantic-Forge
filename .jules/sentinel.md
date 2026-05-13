## 2025-05-15 - Shared Preload Script Exposure
**Vulnerability:** The application uses the same `preload.js` script for both the main BrowserWindow and the guest `<webview>` tag. This exposes sensitive IPC channels (e.g., `save-file`, `store-set`) to potentially untrusted remote web content.
**Learning:** While `contextIsolation` is enabled, the `contextBridge` still exposes the defined `electronAPI` to the global `window` object of the webview, allowing remote scripts to trigger privileged actions.
**Prevention:** Use separate preload scripts for the main window and guest webviews. Guest preloads should only expose the absolute minimum set of APIs required for guest-host communication.
