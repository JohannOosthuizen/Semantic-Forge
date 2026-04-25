## 2026-04-25 - Fix Webview API Exposure
**Vulnerability:** The `<webview>` tag was using the same preload script (`preload.js`) as the main browser window. This script exposed sensitive Electron APIs (like `storeSet`, `saveFile`, and `llmRequest`) to any guest content loaded in the webview.
**Learning:** Guest content in Electron's `<webview>` should always be isolated. Sharing a preload script that contains powerful APIs with untrusted web content is a major security risk.
**Prevention:** Always use separate preload scripts for the main window and any webviews, or avoid using a preload script for webviews entirely if they don't need custom bridge APIs. Content isolation is key.
