## 2025-05-12 - Reverting Webview Isolation for Functional Compatibility
**Vulnerability:** Guest web content isolation (removing preload script).
**Learning:** Removing the preload script from the <webview> tag broke core application features, specifically the 'Inject Rewrite' functionality, which relies on the preload-exposed APIs for context-aware interactions. While isolation is a standard security practice, it must be balanced with functional requirements of the specific application architecture.
**Prevention:** Always verify that core features (like cross-context script execution or IPC) still work after applying "isolation" hardening. If isolation is too restrictive, focus on individual vulnerability remediation (like XSS or IPC input validation) instead.
