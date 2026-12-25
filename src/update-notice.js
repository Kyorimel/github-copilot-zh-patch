'use strict';

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

function readAppVersion(appPath) {
  try {
    const out = execFileSync('powershell.exe', [
      '-NoLogo', '-NoProfile', '-NonInteractive',
      '-Command', '$item = Get-Item -LiteralPath $env:COPILOT_ZH_APP; if ($item) { $item.VersionInfo.ProductVersion }',
    ], {
      encoding: 'utf8',
      timeout: 10000,
      windowsHide: true,
      env: { ...process.env, COPILOT_ZH_APP: appPath },
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return out.trim().split(/\r?\n/).pop()?.trim() || null;
  } catch {
    return null;
  }
}

function readManifest(manifestPath) {
  const text = fs.readFileSync(manifestPath, 'utf8').replace(/^\uFEFF/, '');
  return JSON.parse(text);
}

function getPendingUpdate(manifestPath, currentVersion) {
  if (!currentVersion) return null;
  try {
    const manifest = readManifest(manifestPath);
    const installedVersion = String(manifest.appVersion || '').trim();
    if (!installedVersion || installedVersion === currentVersion) return null;
    if (String(manifest.updateNoticeVersion || '') === currentVersion) return null;
    return { manifest, currentVersion };
  } catch {
    return null;
  }
}

function markNotified(manifestPath, pending) {
  try {
    const manifest = readManifest(manifestPath);
    if (String(manifest.appVersion || '').trim() !== String(pending.manifest.appVersion || '').trim()) return false;
    manifest.updateNoticeVersion = pending.currentVersion;
    const tempPath = `${manifestPath}.${process.pid}.tmp`;
    fs.writeFileSync(tempPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    fs.renameSync(tempPath, manifestPath);
    return true;
  } catch {
    return false;
  }
}

function encodePowerShell(script) {
  return Buffer.from(script, 'utf16le').toString('base64');
}

function makeNoticeCommand(version) {
  const message = `软件版本已更新，某些翻译可能不生效。请更新中文补丁。\n\n当前官方版本：${version}`;
  const psQuote = (s) => `'${s.replace(/'/g, "''")}'`;
  return encodePowerShell(
    `$ws = New-Object -ComObject WScript.Shell; [void]$ws.Popup(${psQuote(message)}, 0, ${psQuote('GitHub Copilot 中文补丁提示')}, 0x40030)`,
  );
}

module.exports = { readAppVersion, getPendingUpdate, markNotified, makeNoticeCommand };
