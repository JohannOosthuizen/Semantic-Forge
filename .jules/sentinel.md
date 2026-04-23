## 2025-05-15 - Shared Preload Script Vulnerability
**Vulnerability:** The `<webview>` tag was configured with `preload="./preload.js"`, sharing the same preload script as the main renderer window.
**Learning:** This exposed powerful Electron APIs (like `saveFile` and `storeSet`) to untrusted guest web pages, allowing them to potentially write files or modify application settings if they could trigger these APIs.
**Prevention:** Never share preload scripts between the main window and guest pages. Guest pages should have no preload script or a highly restricted one.

## 2025-05-15 - XSS in AI-Generated Content
**Vulnerability:** LLM responses were being rendered using `innerHTML` after a simple newline-to-break replacement.
**Learning:** AI-generated content is untrusted and can contain malicious HTML/script tags. Rendering it with `innerHTML` leads to XSS in the renderer process.
**Prevention:** Always use `textContent` or a robust sanitization library when rendering untrusted content, including AI responses. Use CSS (`whitespace-pre-wrap`) for formatting instead of manual HTML manipulation.
