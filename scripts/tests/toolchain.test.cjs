const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { checkToolchain } = require('../check-toolchain.cjs');

const pinnedNode = readFileSync(resolve(__dirname, '../../.node-version'), 'utf8').trim();
const pinnedNpm = require('../../package.json').packageManager.replace(/^npm@/, '');

test('accepts the pinned toolchain', () => {
    assert.doesNotThrow(() => checkToolchain(pinnedNode, `npm/${pinnedNpm} node/v${pinnedNode} win32 x64`));
});
test('accepts compatible patch/minor updates on the same major version (e.g. Vercel)', () => {
    assert.doesNotThrow(() => checkToolchain('24.24.0', 'npm/11.21.3 node/v24.24.0 linux x64'));
});
test('rejects unsupported Node before installation', () => {
    assert.throws(() => checkToolchain('20.18.0', `npm/${pinnedNpm}`), /Use Node/);
    assert.throws(() => checkToolchain('24.18.0', `npm/${pinnedNpm}`), /Use Node/);
    assert.throws(() => checkToolchain('25.0.0', `npm/${pinnedNpm}`), /Use Node/);
});
test('rejects incompatible npm versions', () => {
    assert.throws(() => checkToolchain(pinnedNode, 'npm/10.8.2'), /Use npm/);
    assert.throws(() => checkToolchain(pinnedNode, 'npm/11.10.0'), /Use npm/);
    assert.throws(() => checkToolchain(pinnedNode, 'npm/12.0.0'), /Use npm/);
});
test('rejects missing npm context with an actionable error', () => {
    assert.throws(() => checkToolchain(pinnedNode), /npm run check:toolchain/);
});
