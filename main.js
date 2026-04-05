const { app, BrowserWindow,ipcMain} = require('electron');
const path = require('path');

const folderPath = app.getPath('userData');
const filePath = path.join(folderPath, 'settings.json');

const fs = require('fs');


const DATA_FILE = path.join(__dirname, 'data.json');


function writeScore(player,score){
    const data= JSON.stringify({player:player,score:score});
    fs.appendFileSync(DATA_FILE,data+"\n");
}



const secret = 5;

let attempt = 10;
let user ='';



function check(num){
    let score=attempt;
    num = Number(num);
    if(attempt>0){
        attempt--;
        console.log("Valeur de attempt :", attempt);
        console.log("Type de attempt :", typeof attempt);
        if(num==secret) {
            try{
                writeScore(user,score);
            }catch(error){

            }finally{
                return 'Felicitation vous avez gagne. \n Votre score est de '+score; 
            }
             
        }
        if(num>secret) return num+' est trop grand';
        if(num<secret) return num+' est trop petit';
        
    }
    else{
        writeScore(user,score);
        return "Perdu";
    }
    
    
}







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

ipcMain.on('set-user',(event,user_)=>{
    user=user_
})

ipcMain.handle('guess:check',(event,num)=>{
    return check(num);
})

ipcMain.handle('guess:new',async()=>{
    attempt=10;
    return attempt;
})

app.whenReady().then(createWindow);

app.on('window-all-closed',()=>{
    if(process.platform!='darwin')app.quit();
})
