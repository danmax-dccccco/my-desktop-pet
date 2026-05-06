const { exec } = require('child_process');
const platform = process.platform;
const arch = process.arch;

console.log(`Building for ${platform} ${arch}...`);

// 构建前端
exec('npm run build', (error, stdout, stderr) => {
  if (error) {
    console.error('Build failed:', error);
    return;
  }

  console.log('Frontend built successfully');
  console.log(stdout);

  // 根据平台选择不同的构建命令
  if (platform === 'darwin') {
    console.log('Mac build ready!');
    console.log('Run: npx electron-builder --mac');
  } else if (platform === 'win32') {
    console.log('Windows build ready!');
    console.log('Run: npx electron-builder --win');
  } else if (platform === 'linux') {
    console.log('Linux build ready!');
    console.log('Run: npx electron-builder --linux');
  } else {
    console.log('Unknown platform:', platform);
  }
});