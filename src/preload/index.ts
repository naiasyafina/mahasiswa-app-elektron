import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {

  getAll: () =>
    ipcRenderer.invoke('mahasiswa:getAll'),

  insert: (data) =>
    ipcRenderer.invoke('mahasiswa:insert', data),

  update: (id, data) =>
    ipcRenderer.invoke('mahasiswa:update', id, data),

  delete: (id) =>
    ipcRenderer.invoke('mahasiswa:delete', id),

  getAllDosen: () =>
    ipcRenderer.invoke('dosen:getAll'),

  insertDosen: (data) =>
    ipcRenderer.invoke('dosen:insert', data),

  updateDosen: (id, data) =>
    ipcRenderer.invoke('dosen:update', id, data),

  deleteDosen: (id) =>
    ipcRenderer.invoke('dosen:delete', id),
});