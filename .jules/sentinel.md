## 2026-06-26 - [CRITICAL] IPC Sender Spoofing and Webview Isolation
**Vulnerability:** Guest content in a `<webview>` was able to access privileged Electron APIs (via a shared preload script) and potentially trigger IPC handlers in the main process (e.g., file system writes, LLM requests).
**Learning:** By default, if a `<webview>` uses the same preload script as the main window, it inherits all exposed APIs. Furthermore, IPC handlers are process-wide and don't distinguish between senders unless explicitly checked.
**Prevention:** Remove `preload` from `<webview>` if not strictly necessary. Always use `event.sender.getType() !== 'webview'` in `ipcMain` handlers to verify the sender.

## 2026-06-26 - [HIGH] XSS in Renderer UI
**Vulnerability:** User-controlled strings (prompts and LLM responses) were rendered using `innerHTML`, allowing for arbitrary script execution in the renderer process.
**Learning:** Even internal tool outputs (like LLM responses) should be treated as untrusted if they are rendered in the UI.
**Prevention:** Use `textContent` or `createElement` for all user-facing strings. Use CSS (`white-space: pre-wrap`) to preserve formatting instead of `<br>` tags.
