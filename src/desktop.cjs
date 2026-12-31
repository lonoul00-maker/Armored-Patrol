const {app,BrowserWindow,session,ipcMain,utilityProcess}=require('electron')
const path=require('path')
let room
function closeRoom(){room?.kill();room=null}
app.on('before-quit',closeRoom)
app.whenReady().then(()=>{
 const w=new BrowserWindow({width:1440,height:900,minWidth:930,minHeight:590,autoHideMenuBar:true,backgroundColor:'#101820',webPreferences:{preload:path.join(__dirname,'preload.cjs'),backgroundThrottling:false,sandbox:true,contextIsolation:true,nodeIntegration:false}})
 w.removeMenu()
 ipcMain.handle('lan:create',e=>{
 if(e.sender!==w.webContents||room)return {error:'Комната уже запущена'}
 return new Promise(resolve=>{
 const proc=room=utilityProcess.fork(path.join(__dirname,'server.cjs'),[],{serviceName:'Armored Patrol LAN'})
 proc.once('message',resolve)
 proc.once('exit',()=>{if(proc===room)room=null;resolve({error:'Сервер остановлен'})})
 })
 })
 ipcMain.handle('lan:stop',e=>{if(e.sender===w.webContents)closeRoom()})
 w.on('closed',closeRoom)
 w.webContents.on('did-start-loading',closeRoom)
 w.webContents.setWindowOpenHandler(()=>({action:'deny'}))
 w.webContents.on('will-navigate',e=>e.preventDefault())
 session.defaultSession.setPermissionRequestHandler((web,permission,done)=>done(permission==='fullscreen'))
 w.maximize()
 w.loadFile('index.html')
})
app.on('window-all-closed',()=>app.quit())
