/**
 * 构建脚本 - 将项目打包为单个自包含 HTML 文件
 *
 * 功能：
 * 1. 读取 index.html
 * 2. 内联所有 CSS（<link> -> <style>）
 * 3. 打包所有 JS 模块为单个 <script> 块
 * 4. 将图片/音频等资源转为 base64 内联
 * 5. 输出到 dist/index.html
 *
 * 用法：
 *   node tools/build.js
 *
 * TODO: 实现以下功能
 * - [ ] CSS 内联
 * - [ ] JS 模块打包（可考虑使用 esbuild 或 rollup）
 * - [ ] 资源 base64 内联
 * - [ ] HTML 压缩
 * - [ ] 输出文件大小检查（Playable Ad 通常限制 2-5MB）
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SRC_HTML = path.join(ROOT, 'index.html');

console.log('========================================');
console.log('  宝可梦弹珠台 - 构建工具');
console.log('========================================');
console.log('');
console.log('⚠ 此脚本为占位版本，完整打包功能待实现。');
console.log('');
console.log('项目根目录:', ROOT);
console.log('输出目录:  ', DIST);
console.log('源 HTML:   ', SRC_HTML);
console.log('');

// 确保 dist 目录存在
if (!fs.existsSync(DIST)) {
    fs.mkdirSync(DIST, { recursive: true });
}

// 占位：直接复制 index.html 到 dist
try {
    const html = fs.readFileSync(SRC_HTML, 'utf-8');
    const outputPath = path.join(DIST, 'index.html');
    fs.writeFileSync(outputPath, html, 'utf-8');
    console.log(`✓ 已复制到 ${outputPath}`);
    console.log(`  文件大小: ${(Buffer.byteLength(html, 'utf-8') / 1024).toFixed(1)} KB`);
    console.log('');
    console.log('注意：当前仅为简单复制，尚未执行资源内联和打包。');
} catch (err) {
    console.error('✗ 构建失败:', err.message);
    process.exit(1);
}
