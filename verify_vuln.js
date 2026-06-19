const { _electron } = require('playwright-core');
const path = require('path');

(async () => {
  console.log('Launching Electron...');
  const electronApp = await _electron.launch({
    args: ['.', '--no-sandbox'],
    executablePath: '/app/node_modules/.bin/electron'
  });

  try {
    const window = await electronApp.firstWindow();
    console.log('Main window loaded.');

    // Wait for webview to be ready
    console.log('Waiting for webview to load...');

    // We need to wait a bit for the webview to initialize and the preload script to run
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Try to access electronAPI from within the webview
    // Note: webview.executeJavaScript returns a promise that resolves with the result
    const hasAPI = await window.evaluate(async () => {
      const webview = document.getElementById('webview');
      return await webview.executeJavaScript('!!window.electronAPI');
    });

    console.log(`Vulnerability check: window.electronAPI exists in webview? ${hasAPI}`);

    if (hasAPI) {
      console.log('CONFIRMED: Vulnerability exists. Guest content can access privileged APIs.');
    } else {
      console.log('SAFE: window.electronAPI is not accessible in webview.');
    }

  } catch (error) {
    console.error('Error during verification:', error);
  } finally {
    await electronApp.close();
  }
})();
