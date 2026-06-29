const mediaManager = require('./bridge/media-manager');
const titlebarUI = require('./ui/titlebar');
const dropzoneUI = require('./ui/dropzone');

function formatTime(secs) {
  const minutes = Math.floor(secs / 60) || 0;
  const seconds = Math.floor(secs % 60) || 0;
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

let totalDuration = 0;

window.addEventListener('DOMContentLoaded', () => {
  titlebarUI.init();
  dropzoneUI.init();
  mediaManager.boot();

  const playPauseBtn = document.getElementById('play-pause-btn');
  const trackNameDisplay = document.getElementById('track-name');
  const timeDisplay = document.getElementById('time-display');

  window.updatePlayerUI = (state, data) => {
    switch (state) {
      case 'load':
        trackNameDisplay.innerText = data.filename;
        totalDuration = data.duration;
        timeDisplay.innerText = `0:00 / ${formatTime(totalDuration)}`;
        playPauseBtn.innerText = 'Pause';
        break;
      case 'play':
        playPauseBtn.innerText = 'Pause';
        break;
      case 'pause':
        playPauseBtn.innerText = 'Play';
        break;
      case 'time':
        timeDisplay.innerText = `${formatTime(data.seek)} / ${formatTime(totalDuration)}`;
        break;
      case 'stop':
        timeDisplay.innerText = `0:00 / 0:00`;
        playPauseBtn.innerText = 'Play';
        break;
    }
  };

  playPauseBtn.addEventListener('click', () => {
    mediaManager.togglePlay();
  });
});