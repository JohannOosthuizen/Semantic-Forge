## 2025-05-14 - Webview Isolation Failure via Shared Preload
**Vulnerability:** The `<webview>` tag was using the same `preload.js` as the main window, exposing privileged APIs (file system access, LLM keys) to untrusted guest websites.
**Learning:** In Electron, sharing preload scripts between the main window and a webview is extremely dangerous as it breaks the security boundary between the chrome and the content.
**Prevention:** Always isolate webviews by removing preload scripts that expose internal APIs or use a dedicated, minimal preload script for guest content that only provides necessary, non-privileged functionality.
