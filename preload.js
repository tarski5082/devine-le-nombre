const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('guess', {
    
    setUser: (user) => {
        ipcRenderer.send('set-user', user);
    },

    check: async (num) => {
        return await ipcRenderer.invoke('guess:check', num);
    },
    newGame:async() => {
        return await ipcRenderer.invoke('guess:new');
    }
});