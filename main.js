const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

// Environment detection
const isDev = process.env.NODE_ENV === 'development' || process.env.ELECTRON_IS_DEV === 'true';

// Create main window
function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 800,
        minHeight: 600,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            enableRemoteModule: true,
            webSecurity: false // Only for development!
        },
        show: false,
        icon: path.join(__dirname, 'assets', 'icon.png') // Add app icon
    });

    // Load the app
    if (isDev) {
        win.loadURL('http://localhost:3000');
        // DevTools removed - use Cmd+Option+I to open manually when needed
        console.log('Running in development mode');
    } else {
        const indexPath = path.join(__dirname, 'build', 'index.html');
        
        if (!fs.existsSync(indexPath)) {
            console.error('Production build not found! Run "npm run build" first.');
            app.quit();
            return;
        }
        
        win.loadFile(indexPath);
    }

    // Window management
    win.once('ready-to-show', () => {
        win.show();
        win.focus();
    });

    // Error handling
    win.webContents.on('did-fail-load', () => {
        if (isDev) {
            console.error('Failed to load dev server. Is React running?');
        } else {
            console.error('Failed to load production build');
        }
    });

    return win;
}

// Electron app lifecycle
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});