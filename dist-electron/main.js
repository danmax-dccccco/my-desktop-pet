//#region \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, { get: (a, b) => (typeof require !== "undefined" ? require : a)[b] }) : x)(function(x) {
	if (typeof require !== "undefined") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + x + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
//#endregion
//#region electron/main.cjs
var require_main = /* @__PURE__ */ __commonJSMin((() => {
	var { app, BrowserWindow, ipcMain } = __require("electron");
	var path = __require("path");
	function createWindow() {
		const win = new BrowserWindow({
			width: 200,
			height: 200,
			transparent: true,
			frame: false,
			resizable: false,
			alwaysOnTop: true,
			hasShadow: false,
			webPreferences: {
				nodeIntegration: true,
				contextIsolation: false,
				preload: path.join(__dirname, "preload.js")
			}
		});
		win.setBackgroundColor("#00000000");
		ipcMain.on("set-ignore-mouse-events", (event, ignore, options) => {
			win.setIgnoreMouseEvents(ignore, options);
		});
		if (process.env.VITE_DEV_SERVER_URL) win.loadURL(process.env.VITE_DEV_SERVER_URL);
		else win.loadFile(path.join(__dirname, "../dist/index.html"));
	}
	app.whenReady().then(createWindow);
}));
//#endregion
export default require_main();
