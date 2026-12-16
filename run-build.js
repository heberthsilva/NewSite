const { spawn } = require('child_process');
const fs = require('fs');

console.log('Starting build...');

const child = spawn('cmd', ['/c', 'npx next build'], {
  cwd: process.cwd(),
  stdio: ['pipe', 'pipe', 'pipe'],
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
});

let stdout = '';
let stderr = '';

child.stdout.on('data', (data) => {
  const text = data.toString();
  stdout += text;
  process.stdout.write(text);
});

child.stderr.on('data', (data) => {
  const text = data.toString();
  stderr += text;
  process.stderr.write(text);
});

child.on('close', (code) => {
  console.log('\n--- Build finished with code:', code, '---');
  fs.writeFileSync('build_stdout.txt', stdout);
  fs.writeFileSync('build_stderr.txt', stderr);
  process.exit(code);
});

child.on('error', (err) => {
  console.error('Spawn error:', err);
  process.exit(1);
});

// Timeout after 5 minutes
setTimeout(() => {
  console.log('\n--- Build timeout after 5 minutes ---');
  child.kill('SIGTERM');
}, 300000);
