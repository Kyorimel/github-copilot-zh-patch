'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {
  readAppVersion,
  getPendingUpdate,
  markNotified,
  makeNoticeCommand,
  spawnNotice,
} = require('./update-notice');

const DEFAULT_APP = path.join(process.env.LOCALAPPDATA || '', 'Programs', 'GitHub Copilot', 'github.exe');

function withManifest(run, initial = { appVersion: '1.6.2' }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'copilot-zh-update-'));
  const manifestPath = path.join(dir, 'install-manifest.json');
  fs.writeFileSync(manifestPath, `\uFEFF${JSON.stringify(initial)}`, 'utf8');
  try { return run(manifestPath); }
  finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

test('no notice when the installed patch matches the current app version', () => {
  withManifest((manifestPath) => {
    assert.equal(getPendingUpdate(manifestPath, '1.6.2'), null);
  });
});

test('notice is one-time per app version and can trigger for a later update', () => {
  withManifest((manifestPath) => {
    const pending = getPendingUpdate(manifestPath, '1.7.0');
    assert.equal(pending.currentVersion, '1.7.0');
    assert.equal(markNotified(manifestPath, pending), true);
    assert.equal(getPendingUpdate(manifestPath, '1.7.0'), null);
    assert.equal(getPendingUpdate(manifestPath, '1.8.0').currentVersion, '1.8.0');
  });
});

test('notice command contains the requested Chinese message and current version', () => {
  const script = Buffer.from(makeNoticeCommand('1.7.0'), 'base64').toString('utf16le');
  assert.match(script, /软件版本已更新，某些翻译可能不生效/);
  assert.match(script, /1\.7\.0/);
});

test('notice popup is spawned without detached, so the dialog actually shows', () => {
  let seen = null;
  const fakeSpawn = (cmd, args, opts) => {
    seen = { cmd, args, opts };
    return { once() {}, unref() {} };
  };
  spawnNotice('1.8.0', fakeSpawn);
  assert.equal(seen.cmd, 'powershell.exe');
  assert.ok(!seen.opts.detached, 'detached PowerShell exits immediately and never shows the popup');
  assert.equal(seen.opts.windowsHide, true);
  const enc = seen.args[seen.args.indexOf('-EncodedCommand') + 1];
  assert.match(Buffer.from(enc, 'base64').toString('utf16le'), /1\.8\.0/);
});

test('installed executable version can be read from Windows metadata', {
  skip: process.platform !== 'win32' || !fs.existsSync(process.env.COPILOT_ZH_APP || DEFAULT_APP),
}, () => {
  const appPath = process.env.COPILOT_ZH_APP || DEFAULT_APP;
  assert.match(readAppVersion(appPath), /^\d+(?:\.\d+)+$/);
});
