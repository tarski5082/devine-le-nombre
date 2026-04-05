const { app, BrowserWindow,ipcMain} = require('electron');
const path = require('path');

const folderPath = app.getPath('userData');
const filePath = path.join(folderPath, 'settings.json');





function createWindow(){
    const win = new BrowserWindow({
        width:800,height:600,
        webPreferences:{
            preload:path.join(__dirname,'preload.js'),
            contextIsolation:true,
            nodeIntegration:false
        }
    });
    win.loadFile('renderer/index.html');
    win.webContents.openDevTools();
}
//ipcMain
//ipcMain.handle();



app.whenReady().then(createWindow);

app.on('window-all-closed',()=>{
    if(process.platform!='darwin')app.quit();
})
