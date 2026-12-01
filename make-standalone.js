import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Script } from 'vm';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const jsPath = path.join(distDir, 'bundle');
const cssPath = path.join(distDir, 'bundle.css');

if (!fs.existsSync(jsPath)) {
  console.error('ERROR: dist/bundle not found. Run vite build first.');
  process.exit(1);
}

const jsCode = fs.readFileSync(jsPath, 'utf8');
const cssCode = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, 'utf8') : '';

// Validate JS syntax before proceeding
try {
  new Script(jsCode);
  console.log(`JS: ${(jsCode.length/1024).toFixed(1)} KB — VALID ✓`);
} catch (e) {
  console.error('JS syntax error:', e.message);
  process.exit(1);
}

// Escape any literal </script> inside the JS code to prevent early HTML script termination
const safeJsCode = jsCode.replace(/<\/script/gi, '<\\/script');

const parts = [
  '<!DOCTYPE html>',
  '<html lang="en">',
  '<head>',
  '  <meta charset="UTF-8" />',
  '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
  '  <title>Zaggle Fleet | Enterprise Fleet Management</title>',
  '  <link rel="preconnect" href="https://fonts.googleapis.com">',
  '  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
  '  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">',
  '  <!-- Firebase App & Auth SDK (v10.13.0) -->',
  '  <script src="https://www.gstatic.com/firebasejs/10.13.0/firebase-app-compat.js"></script>',
  '  <script src="https://www.gstatic.com/firebasejs/10.13.0/firebase-auth-compat.js"></script>',
  '  <style>',
  '    * { font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter", "Plus Jakarta Sans", system-ui, sans-serif; letter-spacing: -0.011em; -webkit-font-smoothing: antialiased; }',
  '    .tabular-nums { font-variant-numeric: tabular-nums; }',
  '    .font-mono { font-family: "SF Mono", "JetBrains Mono", "Fira Code", Menlo, monospace !important; }',
  cssCode,
  '  </style>',
  '</head>',
  '<body>',
  '  <div id="root"></div>',
  '  <script>',
  safeJsCode,
  '  </script>',
  '</body>',
  '</html>',
];

const html = parts.join('\n');

const outPath = path.join(rootDir, 'index.html');
fs.writeFileSync(outPath, html, 'utf8');

console.log(`CSS: ${(cssCode.length/1024).toFixed(1)} KB`);
console.log(`Output: index.html (${(html.length/1024).toFixed(1)} KB) — Standalone ready ✓`);
