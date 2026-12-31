const {contextBridge,ipcRenderer}=require('electron')
contextBridge.exposeInMainWorld('lan',{
 create:()=>ipcRenderer.invoke('lan:create'),
 stop:()=>ipcRenderer.invoke('lan:stop')
})
