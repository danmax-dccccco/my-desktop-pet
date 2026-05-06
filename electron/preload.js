const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  setIgnoreMouseEvents: (ignore, options) => ipcRenderer.send('set-ignore-mouse-events', ignore, options),
  moveWindow: (position) => ipcRenderer.send('move-window', position),
  getCurrentPosition: () => {
    return new Promise((resolve) => {
      ipcRenderer.send('get-window-position');
      ipcRenderer.once('window-position', (event, pos) => resolve(pos));
    });
  }
});

// 注入窗口对象（仅用于开发调试）
contextBridge.exposeInMainWorld('getCurrentWindow', () => {
  return globalThis.getCurrentWindow?.();
});