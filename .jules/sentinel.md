## 2025-05-27 - [IPC and Renderer Hardening]
**Vulnerability:** IPC handlers were exposed to potential spoofing from guest content in the webview, and LLM-generated content was rendered using `innerHTML`, leading to XSS. Manual string escaping for `executeJavaScript` was also prone to injection.
**Learning:** Guest content in Electron `webview` tags can sometimes trigger IPC messages if not explicitly validated. Trusting LLM output as HTML directly in the UI is highly risky.
**Prevention:** Always use `event.sender.getType() === 'window'` to validate IPC senders. Use `textContent` for untrusted content. Utilize `JSON.stringify()` for safe script injection into webviews.
