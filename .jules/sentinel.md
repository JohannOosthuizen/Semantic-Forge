## 2026-06-26 - IPC Sender Validation and XSS Prevention in Electron

**Vulnerability:**
1. **IPC Spoofing:** Guest content in a `<webview>` could potentially invoke privileged IPC handlers (like `save-file` or `llm-request`) if a preload script was shared or if the sender type was not validated in the main process.
2. **Cross-Site Scripting (XSS):** LLM outputs and user-defined prompts were rendered using `innerHTML`, allowing for arbitrary script execution if the content contained malicious HTML tags.

**Learning:**
Electron IPC handlers are global to the process. Even if `contextIsolation` is enabled, any process (including guest webviews) that can send IPC messages can trigger these handlers unless explicitly checked. `event.sender.getType()` is a reliable way to distinguish between the main window and a webview.
For XSS, `textContent` is a safer alternative to `innerHTML` for plain text or content where HTML is not intended to be parsed. However, it requires CSS (`white-space: pre-wrap`) to maintain intentional line breaks.

**Prevention:**
1. **Validate IPC Senders:** Always implement a `validateSender` helper in the main process that checks `event.sender.getType() !== 'webview'` for all privileged handlers.
2. **Avoid innerHTML:** Use `textContent` and `createElement` for rendering any content that may be influenced by users or external APIs (like LLMs).
3. **Isolate Webviews:** Avoid attaching preload scripts to `<webview>` tags unless strictly necessary, and ensure they don't leak privileged APIs.
4. **Protocol Validation:** When using `shell.openExternal`, always validate the URL protocol against an allow-list (e.g., `http:`, `https:`).
