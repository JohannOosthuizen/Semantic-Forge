const { app, BrowserWindow, ipcMain, session, shell, dialog } = require('electron');
const path = require('path');
const fs = require('fs').promises;
const Store = require('electron-store').default;
const axios = require('axios');
const OpenAI = require('openai');
const TurndownService = require('turndown');
const { spawn } = require('child_process');
const tmp = require('tmp');
const util = require('util');

const store = new Store();

// Security: Track authorized file paths to prevent arbitrary file writes
const authorizedPaths = new Set();

/**
 * Security: Validates that IPC messages originate from the main window
 * and not from guest content in the webview.
 */
function validateSender(event) {
    if (event.sender.getType() !== 'window') {
        console.error('Unauthorized IPC message from sender type:', event.sender.getType());
        return false;
    }
    return true;
}

// Helper function for Markdown conversion
function convertToMarkdown(htmlContent, useDocling) {
    return new Promise((resolve, reject) => {
        console.log(`[convertToMarkdown] Starting conversion. useDocling: ${useDocling}`);
        if (useDocling) {
            const pythonScript = `
import sys
import traceback
import tempfile
import os
from docling.document_converter import DocumentConverter

temp_path = None
try:
    html_content = sys.stdin.read()
    
    with tempfile.NamedTemporaryFile(mode='w', delete=False, suffix='.html', encoding='utf-8') as f:
        f.write(html_content)
        temp_path = f.name

    converter = DocumentConverter()
    result = converter.convert(temp_path)
    md = result.document.export_to_markdown(image_export_mode='placeholder')
    print(md)
except Exception as e:
    print(traceback.format_exc(), file=sys.stderr)
    sys.exit(1)
finally:
    if temp_path and os.path.exists(temp_path):
        os.unlink(temp_path)
`;
            const python = spawn('python', ['-c', pythonScript]);
            
            let stdout = '';
            let stderr = '';

            python.stdout.on('data', (data) => {
                stdout += data.toString();
            });

            python.stderr.on('data', (data) => {
                stderr += data.toString();
            });

            python.on('close', (code) => {
                if (code !== 0) {
                    console.warn('[convertToMarkdown] Docling conversion failed, falling back to Turndown.', stderr);
                    const turndown = new TurndownService();
                    resolve(turndown.turndown(htmlContent));
                } else {
                    console.log('[convertToMarkdown] Docling conversion successful.');
                    resolve(stdout);
                }
            });

            python.stdin.write(htmlContent || '');
            python.stdin.end();
        } else {
            console.log('[convertToMarkdown] Using Turndown for conversion.');
            const turndown = new TurndownService();
            resolve(turndown.turndown(htmlContent));
        }
    });
}


function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
            webviewTag: true
        },
    });

    win.loadFile('index.html');

    session.defaultSession.clearCache().catch(console.error);
    session.defaultSession.clearStorageData().catch(console.error);

    ipcMain.handle('restore-session', (event) => {
        if (!validateSender(event)) throw new Error('Unauthorized');
        return {
            lastUrl: store.get('lastUrl', 'https://www.google.com'),
            bookmarks: store.get('bookmarks', []),
        };
    });

    ipcMain.on('open-auth', (event, authUrl) => {
        if (!validateSender(event)) return;

        // Security: Validate URL and protocol
        try {
            const url = new URL(authUrl);
            if (url.protocol === 'http:' || url.protocol === 'https:') {
                shell.openExternal(authUrl);
            } else {
                console.warn('Blocked open-auth request for non-http/https protocol:', url.protocol);
            }
        } catch (error) {
            console.error('Invalid URL in open-auth:', authUrl);
        }
    });

    ipcMain.handle('store-get', (event, key) => {
        if (!validateSender(event)) throw new Error('Unauthorized');
        return store.get(key);
    });
    ipcMain.on('store-set', (event, key, value) => {
        if (!validateSender(event)) return;
        store.set(key, value);
    });

    ipcMain.handle('show-save-dialog', async (event, options) => {
        if (!validateSender(event)) throw new Error('Unauthorized');
        const result = await dialog.showSaveDialog(options);
        if (result.filePath) {
            authorizedPaths.add(result.filePath);
            // Optional: Auto-expire authorized path after some time
            setTimeout(() => authorizedPaths.delete(result.filePath), 600000); // 10 minutes
        }
        return result;
    });

    ipcMain.handle('save-file', async (event, content, filePath) => {
        if (!validateSender(event)) throw new Error('Unauthorized');

        // Security: Ensure the file path was authorized via show-save-dialog
        if (!authorizedPaths.has(filePath)) {
            console.error('Unauthorized file write attempt to:', filePath);
            return { success: false, error: 'Unauthorized path' };
        }

        try {
            await fs.writeFile(filePath, content);
            return { success: true };
        } catch (error) {
            console.error('Failed to save file:', error);
            return { success: false, error: 'Internal save error' }; // Security: Don't leak full error details
        }
    });

    // IPC handler for Markdown conversion
    ipcMain.handle('convert-to-markdown', async (event, html, useDocling) => {
        if (!validateSender(event)) throw new Error('Unauthorized');
        return await convertToMarkdown(html, useDocling);
    });

    // IPC handler for LLM requests
    ipcMain.handle('llm-request', async (event, inputContent, isThemePrompt) => {
        if (!validateSender(event)) throw new Error('Unauthorized');
        let llmEndpoint = store.get('llmEndpoint', 'https://api.openai.com/v1');
        const llmModel = store.get('llmModel', 'gpt-4');
        const apiKey = store.get('apiKey', 'not-set');

        if (llmEndpoint.endsWith('/chat/completions')) {
            llmEndpoint = llmEndpoint.slice(0, -'/chat/completions'.length);
        }

        try {
            const prompt = isThemePrompt 
                ? inputContent 
                : `Re-write or analyze this snippet: \n\n${inputContent}`;
            console.log('LLM Prompt:', prompt);

            // OpenAI call
            const openai = new OpenAI({ baseURL: llmEndpoint, apiKey });
            const response = await openai.chat.completions.create({
                model: llmModel,
                messages: [{ role: 'user', content: prompt }],
            });

            console.log('LLM Response:', JSON.stringify(response, null, 2));

            return { success: true, content: response.choices[0].message.content };

        } catch (error) {
            console.error('LLM Request Error:', error);
            return { success: false, error: error.message };
        }
    });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});