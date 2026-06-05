## 2025-05-14 - Unprotected IPC Handlers in Electron Webview
**Vulnerability:** IPC handlers in the main process were accessible to guest content within the `<webview>` tag because they did not validate the sender's origin. An attacker could potentially compromise a loaded website and use it to invoke privileged Electron APIs like `shell.openExternal` or `fs.writeFile`.
**Learning:** In Electron, `ipcMain` handlers receive messages from any frame, including those in a `<webview>`, unless explicitly checked. Using `event.sender.getType() === 'webview'` is a robust way to identify and block unauthorized requests from guest content.
**Prevention:** Always implement a `validateSender` helper and apply it to all IPC handlers that perform sensitive operations or access local resources.
