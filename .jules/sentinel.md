## 2025-05-31 - IPC Sender Validation and XSS Hardening
**Vulnerability:** IPC handlers were accessible from the guest <webview> context, and AI-generated content was rendered using insecure innerHTML.
**Learning:** Guest content in a <webview> can trigger IPC events if not explicitly blocked in the main process, even with context isolation. Furthermore, untrusted content from LLMs should never be treated as safe HTML.
**Prevention:** Use the `validateSender` helper in all IPC handlers to reject requests where `event.sender.getType() === 'webview'`. Always use `textContent` for dynamic content and handle formatting via CSS `white-space: pre-wrap`.
