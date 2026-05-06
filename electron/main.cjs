const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 200,
    height: 200,
    transparent: true, // 核心：透明
    frame: false, // 无边框
    resizable: false,
    alwaysOnTop: true,
    hasShadow: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  // 彻底去掉 Mac 可能存在的底色
  win.setBackgroundColor("#00000000");

  ipcMain.on("set-ignore-mouse-events", (event, ignore, options) => {
    win.setIgnoreMouseEvents(ignore, options);
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    win.loadFile(path.join(__dirname, "../dist/index.html"));
  }
}

app.whenReady().then(createWindow);
