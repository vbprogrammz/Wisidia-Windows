const { Howl } = require('howler');

let currentTrack = null;
let updateInterval = null;

const mediaManager = {
  boot: () => console.log("Native High-Performance Audio Engine Initialized."),

  importAndPlay: (filePath, onStateChange) => {
    if (currentTrack) {
      currentTrack.stop();
      currentTrack.unload();
      clearInterval(updateInterval);
    }

    let cleanPath = filePath.replace(/\\/g, '/');
    if (cleanPath.startsWith('/')) {
      cleanPath = cleanPath.slice(1);
    }

    const finalUrl = `wisidia://${cleanPath}`;
    const filename = cleanPath.split('/').pop();

    currentTrack = new Howl({
      src: [finalUrl],
      html5: false,
      format: ['mp3', 'wav', 'flac', 'ogg', 'm4a'],
      onload: () => {
        if (onStateChange) onStateChange('load', { filename, duration: currentTrack.duration() });
      },
      onplay: () => {
        if (onStateChange) onStateChange('play');
        clearInterval(updateInterval);
        updateInterval = setInterval(() => {
          if (currentTrack && currentTrack.playing()) {
            if (onStateChange) onStateChange('time', { seek: currentTrack.seek() });
          }
        }, 250);
      },
      onpause: () => {
        if (onStateChange) onStateChange('pause');
      },
      onstop: () => {
        if (onStateChange) onStateChange('stop');
        clearInterval(updateInterval);
      },
      onloaderror: (id, err) => console.error("Pipeline streaming failure code:", err)
    });

    currentTrack.play();
  },

  togglePlay: () => {
    if (!currentTrack) return;
    if (currentTrack.playing()) {
      currentTrack.pause();
    } else {
      currentTrack.play();
    }
  }
};

module.exports = mediaManager;