/* 웹슬라이드 PC 앱 — 화면(웹앱)에 내주는 작은 다리. 파일 열기·닫기 전 저장·업데이트만 다룬다. */
'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desk', {
  ready: () => ipcRenderer.invoke('ws:ready'),
  onOpenFiles: (cb) => ipcRenderer.on('ws:open-files', (_e, list) => cb(list)),
  onFlush: (cb) => ipcRenderer.on('ws:flush', () => cb()),
  flushed: () => ipcRenderer.send('ws:flushed'),
  openExternal: (url) => ipcRenderer.send('ws:open-external', String(url)),
  update: {
    status: () => ipcRenderer.invoke('ws:update-status'),
    check: () => ipcRenderer.invoke('ws:update-check'),
    restart: () => ipcRenderer.invoke('ws:update-restart'),
    onChange: (cb) => ipcRenderer.on('ws:update', (_e, s) => cb(s)),
  },
});
