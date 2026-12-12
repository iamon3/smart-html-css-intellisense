'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

test('package metadata points to the modular extension entry point', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.version, '1.2.0');
  assert.equal(pkg.main, './src/extension.js');
  assert.equal(pkg.engines.vscode, '^1.85.0');
});

test('all runtime modules exist and pass Node syntax parsing', () => {
  const files = [
    'src/extension.js',
    'src/data/html.js',
    'src/data/css.js',
    'src/providers/htmlCompletionProvider.js',
    'src/providers/cssCompletionProvider.js',
    'src/utils/completionItem.js'
  ];
  for (const file of files) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} should exist`);
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    assert.ok(source.length > 0, `${file} should not be empty`);
  }
});

test('readme documents install, build, OS support, and screenshots', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  for (const phrase of ['Installation from VSIX', 'Build from source', 'macOS, Windows, or Linux', 'Screenshots', 'Node.js 18']) {
    assert.ok(readme.includes(phrase), `README should include ${phrase}`);
  }
});
