## 2026-06-11 - Electron IPC Hardening & XSS Mitigation
**Vulnerability:** Privileged IPC handlers were accessible to guest content in `<webview>` tags, and LLM responses were rendered via `innerHTML`, leading to XSS.
**Learning:** Guest content in Electron can sometimes spoof IPC messages if not explicitly validated. Always use `event.sender.getType()` to verify the source of IPC calls.
**Prevention:** Implement a central `validateSender` helper for all IPC handlers and use `textContent` instead of `innerHTML` for any dynamic content.
