## 2025-05-26 - Safe Code Injection in Electron Webviews
**Vulnerability:** Remote Code Execution (RCE) or Cross-Site Scripting (XSS) via unsafe string interpolation in `webview.executeJavaScript`.
**Learning:** Manual string escaping (e.g., `.replace(/'/g, "\\'")`) is fragile and can be bypassed by complex payloads or newlines. Using `JSON.stringify()` provides a robust and native way to safely escape data being passed into a JavaScript execution context.
**Prevention:** Always use `JSON.stringify()` when injecting data into a guest page via `executeJavaScript` to ensure correct escaping and prevent injection attacks.
