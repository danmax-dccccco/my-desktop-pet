# Desktop Pet - 跨平台桌面宠物

支持 Windows 和 macOS 的桌面宠物应用，可以在桌面上自由拖拽和切换不同的宠物形象。

## 功能特点

- 🖱️ **自由拖拽** - 按住宠物即可拖动
- 🎨 **多宠物切换** - 点击宠物可切换不同形象
- 💫 **流畅动画** - 菜单弹出动画效果
- 🌈 **跨平台** - 支持 Windows 和 macOS
- 🚀 **轻量级** - 基于 Electron + Vue3 开发

## 开发运行

### 安装依赖
```bash
npm install
```

### 开发模式运行
```bash
npm run dev
```

### 打包应用

#### Mac 平台
```bash
npm run build:mac
# 然后安装 electron-builder
npm install -g electron-builder
# 打包 DMG
npx electron-builder --mac
```

#### Windows 平台
```bash
npm run build:win
# 然后安装 electron-builder
npm install -g electron-builder
# 打包 EXE
npx electron-builder --win
```

## 技术栈

- **前端**: Vue 3 + Vite
- **桌面**: Electron
- **构建**: Electron Builder

## 项目结构

```
src/
├── App.vue              # 主应用组件
├── assets/              # 宠物图片资源
electron/
├── main.cjs             # Electron 主进程
├── preload.js           # 预加载脚本
package.json             # 项目配置
```

## 平台适配

### macOS 特性
- 使用 NSPanel 窗口类型
- 透明窗口支持
- 全屏兼容
- 跨桌面显示

### Windows 特性
- Panel 窗口类型
- 任务栏隐藏
- 透明窗口支持

## 使用说明

1. **拖动宠物**: 按住宠物图片即可拖动到桌面任何位置
2. **切换宠物**: 点击宠物图片，从弹出菜单中选择想要的宠物
3. **自动穿透**: 鼠标离开宠物区域时，窗口会自动穿透点击

## 注意事项

- macOS 系统需要在系统偏好设置 > 安全性与隐私 > 隐私中授予屏幕录制权限
- Windows 系统需要确保 .NET Framework 已安装
- 透明窗口在两个平台都需要特殊的窗口设置

## 开发者

基于 Electron + Vue3 构建，支持跨平台打包。