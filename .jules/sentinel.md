## 2024-05-22 - [Critical] Insecure Guest Isolation in <webview>
**Vulnerability:** The `<webview>` tag used for rendering untrusted guest content shared the same `preload.js` as the main window. This preload script exposed sensitive host APIs (like `saveFile` and `storeSet`) to the guest window.
**Learning:** Guest content in Electron should never have access to host-level APIs or IPC handlers that can modify the system state or settings.
**Prevention:** Remove preload scripts from `<webview>` tags unless absolutely necessary, and ensure any preload script used for guest content is strictly audited and minimal.

## 2024-05-22 - [High] XSS via LLM Output and executeJavaScript
**Vulnerability:** AI-generated content from the LLM was being injected into the DOM using `innerHTML`, and into the guest webview using manual string concatenation and escaping within `executeJavaScript`.
**Learning:** AI-generated content is untrusted and can contain malicious scripts. Manual escaping is prone to errors (e.g., handling single quotes or newlines).
**Prevention:** Use `textContent` for displaying untrusted text in the UI and use `JSON.stringify()` to safely escape strings being injected into webview contexts via `executeJavaScript`.
