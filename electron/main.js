/* 웹슬라이드 — 윈도우 PC 앱 (Electron 메인 프로세스)
 * © 2026 jkwoo. All rights reserved.
 *
 * 웹앱과 같은 파일(index.html·css·js·vendor·icons)을 app://webslide 주소로 띄운다.
 * 주소가 늘 같아서 슬라이드(브라우저 저장소)가 PC 앱 안에 계속 남는다.
 * 새 버전은 GitHub 릴리스(latest.yml)에서 뒤에서 받아 두었다가 앱을 닫을 때 설치한다.
 */
'use strict';
const { app, BrowserWindow, ipcMain, dialog, shell, Menu, screen, protocol, net } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..');
const ICON = path.join(ROOT, 'build', 'icon.png');
const ORIGIN = 'app://webslide';
const SERVE = new Set(['index.html', 'css', 'js', 'vendor', 'icons', 'app.webmanifest']); // 앱 화면에 필요한 파일만 내준다
const OPEN_EXTS = new Set(['.html', '.htm', '.json', '.png', '.jpg', '.jpeg', '.gif', '.webp']);
const MAX_FILE = 200 * 1024 * 1024;

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } },
]);

/** webContents.id -> { win, ready, primary, flushed, flushing, timer } */
const wins = new Map();
let pendingFiles = [];

/* ---------- 한 번만 실행: 두 번째 실행에서 연 파일은 열려 있는 창으로 ---------- */
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', (_e, argv, cwd) => {
    const st = primary();
    if (st) { if (st.win.isMinimized()) st.win.restore(); st.win.show(); st.win.focus(); }
    const files = filesFromArgv(argv, cwd);
    if (files.length) sendFiles(files);
  });
}

function primary() {
  for (const st of wins.values()) if (st.primary && !st.win.isDestroyed()) return st;
  return null;
}

function filesFromArgv(argv, cwd) {
  const out = [];
  for (const a of argv.slice(app.isPackaged ? 1 : 2)) {
    if (!a || a.startsWith('-')) continue;
    const p = path.resolve(cwd || process.cwd(), a);
    if (!OPEN_EXTS.has(path.extname(p).toLowerCase())) continue;
    try { if (fs.statSync(p).isFile()) out.push(p); } catch (e) { /* 없는 파일 무시 */ }
  }
  return out;
}

function readMany(paths) {
  const list = [];
  for (const p of paths) {
    try {
      if (fs.statSync(p).size > MAX_FILE) throw new Error('파일이 너무 큽니다 (200MB 초과).');
      list.push({ name: path.basename(p), data: new Uint8Array(fs.readFileSync(p)) });
    } catch (e) { dialog.showErrorBox('파일을 열 수 없습니다', `${p}\n${e.message}`); }
  }
  return list;
}

function sendFiles(paths) {
  const st = primary();
  if (!st || !st.ready) { pendingFiles.push(...paths); return; }
  const list = readMany(paths);
  if (list.length) st.win.webContents.send('ws:open-files', list);
}

/* ---------- app:// 주소로 앱 파일 내주기 ---------- */
function serve(req) {
  const u = new URL(req.url);
  if (u.host !== 'webslide') return new Response('Not found', { status: 404 });
  let p = decodeURIComponent(u.pathname);
  if (p === '/' || p === '') p = '/index.html';
  const rel = path.normalize(p).replace(/^[\\/]+/, '');
  const full = path.join(ROOT, rel);
  if (!SERVE.has(rel.split(/[\\/]/)[0]) || !full.startsWith(ROOT + path.sep)) return new Response('Not found', { status: 404 });
  return net.fetch(pathToFileURL(full).toString());
}

/* ---------- 창 ---------- */
const webPrefs = () => ({ preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false });

function openExternalSafe(url) {
  try {
    const u = new URL(url);
    if (['http:', 'https:', 'mailto:'].includes(u.protocol)) shell.openExternal(url);
  } catch (e) { /* 잘못된 주소 무시 */ }
}

/** 앱 밖으로 나가는 이동은 막고 기본 브라우저로. 청중 화면(같은 앱 주소)만 새 창으로 연다 */
function guard(win, st) {
  const wc = win.webContents;
  wc.on('will-navigate', (e, url) => { if (!url.startsWith(ORIGIN + '/')) { e.preventDefault(); openExternalSafe(url); } });
  wc.setWindowOpenHandler(({ url }) => {
    if (url.startsWith(ORIGIN + '/')) {
      return { action: 'allow', overrideBrowserWindowOptions: { autoHideMenuBar: true, icon: ICON, backgroundColor: '#000000', title: '웹슬라이드 — 청중 화면', webPreferences: webPrefs() } };
    }
    openExternalSafe(url);
    return { action: 'deny' };
  });
  wc.on('did-create-window', (child) => track(child, false));
  win.on('close', (e) => {
    // 닫기 전에 고치던 내용을 저장하게 한다(최대 3초)
    if (st.flushed || !st.ready) return;
    e.preventDefault();
    if (st.flushing) return;
    st.flushing = true;
    wc.send('ws:flush');
    st.timer = setTimeout(() => { st.flushed = true; if (!win.isDestroyed()) win.close(); }, 3000);
  });
  win.on('closed', () => { clearTimeout(st.timer); wins.delete(st.id); });
}

function track(win, isPrimary) {
  const st = { id: win.webContents.id, win, ready: false, primary: isPrimary, flushed: false, flushing: false, timer: 0 };
  wins.set(st.id, st);
  guard(win, st);
  return st;
}

function createWindow() {
  const wa = screen.getPrimaryDisplay().workAreaSize;
  const win = new BrowserWindow({
    width: Math.min(1440, Math.round(wa.width * 0.9)),
    height: Math.min(940, Math.round(wa.height * 0.9)),
    minWidth: 720,
    minHeight: 480,
    show: false,
    title: '웹슬라이드',
    icon: ICON,
    backgroundColor: '#f4f5f7',
    autoHideMenuBar: true,
    webPreferences: webPrefs(),
  });
  const st = track(win, true);
  win.once('ready-to-show', () => { win.maximize(); win.show(); win.focus(); });
  win.loadURL(ORIGIN + '/index.html');
  return st;
}

/* ---------- 화면과 주고받기 ---------- */
function from(e) { return wins.get(e.sender.id) || null; }

ipcMain.handle('ws:ready', (e) => {
  const st = from(e);
  if (!st) return [];
  st.ready = true;
  if (!st.primary) return [];
  const first = filesFromArgv(process.argv, process.cwd()).concat(pendingFiles);
  pendingFiles = [];
  return readMany(Array.from(new Set(first)));
});
ipcMain.on('ws:flushed', (e) => {
  const st = from(e);
  if (!st) return;
  clearTimeout(st.timer);
  st.flushed = true;
  if (!st.win.isDestroyed()) st.win.close();
});
ipcMain.on('ws:open-external', (e, url) => { if (from(e)) openExternalSafe(String(url)); });

/* ---------- 자동 업데이트 ----------
 * 켜고 15초 뒤와 6시간마다 GitHub 최신 릴리스(latest.yml)를 확인 → 새 버전을 뒤에서 받아 두고
 * 앱을 닫을 때 조용히 설치(다음에 켜면 새 버전). '다시 시작'을 누르면 저장 후 바로 설치하고 다시 연다. */
const upd = { state: 'idle', version: null, percent: 0, error: '', current: app.getVersion(), url: 'https://github.com/todayplus/webslide/releases/latest' };
let updater = null;
let updRestart = false;

function updSet(o) {
  Object.assign(upd, o);
  for (const st of wins.values()) if (st.ready && !st.win.isDestroyed()) st.win.webContents.send('ws:update', { ...upd });
}
function getUpdater() {
  if (updater !== null) return updater;
  updater = false;
  if (!app.isPackaged) return updater;
  try {
    const u = require('electron-updater').autoUpdater;
    u.autoDownload = true;
    u.autoInstallOnAppQuit = true;
    u.allowPrerelease = false;
    u.logger = null;
    u.on('checking-for-update', () => updSet({ state: 'checking', error: '' }));
    u.on('update-available', (i) => updSet({ state: 'downloading', version: i.version, percent: 0, error: '' }));
    u.on('update-not-available', () => updSet({ state: 'latest', error: '' }));
    u.on('download-progress', (p) => updSet({ state: 'downloading', percent: Math.round(p.percent || 0) }));
    u.on('update-downloaded', (i) => updSet({ state: 'ready', version: i.version, percent: 100, error: '' }));
    u.on('error', (err) => { if (upd.state !== 'ready') updSet({ state: 'error', error: String((err && err.message) || err).split('\n')[0].slice(0, 200) }); });
    updater = u;
  } catch (e) { updater = false; }
  return updater;
}
async function checkUpdate() {
  if (['ready', 'downloading', 'checking'].includes(upd.state)) return { ...upd };
  if (!app.isPackaged) { updSet({ state: 'dev' }); return { ...upd }; }
  const u = getUpdater();
  if (!u) { updSet({ state: 'unavailable' }); return { ...upd }; }
  updSet({ state: 'checking', error: '' });
  try { await u.checkForUpdates(); } catch (e) { updSet({ state: 'error', error: String((e && e.message) || e).split('\n')[0].slice(0, 200) }); }
  return { ...upd };
}

ipcMain.handle('ws:update-status', (e) => (from(e) ? { ...upd } : null));
ipcMain.handle('ws:update-check', (e) => (from(e) ? checkUpdate() : null));
ipcMain.handle('ws:update-restart', (e) => {
  if (!from(e) || upd.state !== 'ready' || !updater) return false;
  updRestart = true;
  for (const st of [...wins.values()]) if (!st.win.isDestroyed()) st.win.close();
  return true;
});

/* ---------- 시작·끝 ---------- */
app.whenReady().then(() => {
  protocol.handle('app', serve);
  Menu.setApplicationMenu(null);
  createWindow();
  if (app.isPackaged) {
    setTimeout(checkUpdate, 15000);
    setInterval(checkUpdate, 6 * 60 * 60 * 1000);
  }
});
app.on('window-all-closed', () => {
  if (updRestart && upd.state === 'ready' && updater) { updater.quitAndInstall(true, true); return; }
  app.quit();
});
