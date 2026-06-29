const { ipcRenderer } = require('electron');

const titlebarUI = {
  init: () => {
    document.getElementById('win-min').addEventListener('click', () => {
      ipcRenderer.send('window-minimize');
    });

    document.getElementById('win-max').addEventListener('click', () => {
      ipcRenderer.send('window-maximize');
    });

    document.getElementById('win-close').addEventListener('click', () => {
      ipcRenderer.send('window-close');
    });
  }
};

module.exports = titlebarUI;