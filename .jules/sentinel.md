## 2025-05-14 - Critical Webview Isolation Vulnerability
**Vulnerability:** The `<webview>` tag in `index.html` was configured with a privileged `preload` script (`preload.js`), granting guest content (external websites) direct access to sensitive Electron APIs, including the file system and application store.

**Learning:** Guest content in a `<webview>` should never be trusted with access to the host's privileged APIs. Even with `contextIsolation: true`, exposing a `preload` script to a `<webview>` that uses the same context as the main window can be dangerous if the IPC handlers on the main process don't strictly validate the sender.

**Prevention:**
1. Avoid using `preload` scripts for guest content in `<webview>` unless absolutely necessary.
2. Always implement a `validateSender` helper in the main process to verify that IPC messages originate from the expected sender (e.g., `event.sender.getType() !== 'webview'`).
3. Return generic error messages from IPC handlers to prevent leaking sensitive system information or stack traces to the renderer or guest processes.
