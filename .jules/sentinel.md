## 2025-05-18 - IPC Sender Validation
**Vulnerability:** IPC handlers in the main process were accessible to guest content in the <webview> tag because of a shared preload script and lack of sender verification.
**Learning:** Guest content in Electron can spoof IPC messages if not strictly isolated. Using `event.sender.getType() === 'webview'` in the main process is a reliable way to block unauthorized requests.
**Prevention:** Always remove preload scripts from guest webviews and implement a `validateSender` helper in `main.js` for all sensitive IPC handlers.
