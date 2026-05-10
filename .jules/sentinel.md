## 2025-05-10 - Secure String Injection in Electron
**Vulnerability:** XSS and script injection when passing data from the renderer to a webview via executeJavaScript.
**Learning:** Using template literals or manual string replacement for escaping is brittle. JSON.stringify() provides a robust way to escape strings for injection into JavaScript execution contexts.
**Prevention:** Always use JSON.stringify() when injecting variables into executeJavaScript and prefer textContent over innerHTML for untrusted content.
