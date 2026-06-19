# Sentinel Security Journal - Semantic-Forge

## 2025-05-14 - Initial Security Scan
**Vulnerability:** Identified multiple XSS risks in `renderer.js` where `innerHTML` is used to render user-defined prompts and LLM responses. Also found insecure use of `shell.openExternal` in `main.js` without protocol validation.
**Learning:** Electron applications often suffer from XSS in the renderer which can be escalated if IPC handlers are not sufficiently hardened.
**Prevention:** Always use `textContent` for dynamic data and validate all inputs in the main process, especially those passed to sensitive APIs like `shell.openExternal` or `fs.writeFile`.
