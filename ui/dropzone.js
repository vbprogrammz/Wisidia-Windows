const { webUtils } = require('electron');
const mediaManager = require('../bridge/media-manager');

const dropzoneUI = {
  init: () => {
    const dropZone = document.getElementById('dropzone');

    window.addEventListener('dragover', (e) => e.preventDefault());
    window.addEventListener('drop', (e) => e.preventDefault());

    dropZone.addEventListener('dragenter', () => dropZone.classList.add('dragover'));
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));

    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('dragover');
      
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        const file = files[0];
        const nativePath = webUtils.getPathForFile(file);
        
        if (!nativePath) return;

        if (file.type.startsWith('audio/') || /\.(mp3|wav|flac|ogg|m4a)$/i.test(file.name)) {
          mediaManager.importAndPlay(nativePath, window.updatePlayerUI);
        } else {
          alert("Unsupported format!");
        }
      }
    });
  }
};

module.exports = dropzoneUI;