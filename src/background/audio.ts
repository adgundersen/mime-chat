const portAudio = require('naudiodon');

let audioInput: string[] = [];

function processAudio(audioInput: Array<string>): Buffer {
    let audio = '';
    audioInput.forEach(chunk => audio += chunk);
    return  Buffer.from(audio, "base64");
}


const updateRecorder = async (Event: any, record: boolean): void => {
  if (record) {
      ia.resume();
  } else {
      ia.pause();
      const audio = processAudio(audioInput);
      // emmit ws event with audio
      // sendAudio(audio);
      audioInput = [];
  }
}


const ia = new portAudio.AudioIO({
  inOptions: {
    channelCount: 1,
    sampleFormat: 16,
    sampleRate: 16000,
    deviceId: -1,
    closeOnError: false,
  }
});
ia.setEncoding('base64');
ia.start();
ia.pause();
ia.on('error', (e: Error) => {
    console.log('Error recording audio', + e);
});
ia.on('data', (chunk: string) => {
  audioInput.push(chunk);
});

export function useIA() {
    return {
        ia,
        processAudio
    }
}
