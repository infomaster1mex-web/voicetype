const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('voicetype', {
  copyToClipboard: (text) => ipcRenderer.send('copy-to-clipboard', text),
  minimize: () => ipcRenderer.send('window-minimize'),
  close: () => ipcRenderer.send('window-close'),
  toggleAlwaysOnTop: (value) => ipcRenderer.send('window-toggle-top', value),
  onToggleRecording: (callback) => ipcRenderer.on('toggle-recording', callback)
});
