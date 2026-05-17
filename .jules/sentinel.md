## 2026-05-17 - [Isolation Failure in Electron Webview]
**Vulnerability:** Guest web content could access sensitive host APIs through a shared preload script.
**Learning:** The `<webview>` tag was configured with the same `preload.js` as the main window, exposing `electronAPI` (including file system and store access) to untrusted remote websites.
**Prevention:** Never share preload scripts between the host and guest webviews. Guest content should be strictly isolated and only communicate via restricted IPC if absolutely necessary.
