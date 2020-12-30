
interface Window {
  AudioContext: any;
  webkitAudioContext: any;
}

interface Event {
  inputBuffer: AudioBuffer;
}

import { Ref } from '@/types/vueRef/index';
import { watch } from 'vue';

export default function useAudioRecorder(record: Ref<boolean>, stream: MediaStream) {

  let audioArray: Int16Array[] = [];
  const bufferLen = 4096;
  const numChannels = 1;

  window.AudioContext = window.AudioContext;
  const audioContext = new AudioContext({ sampleRate: 16000 });

  const source = audioContext.createMediaStreamSource(stream);
  const context = source.context;
  const sampleRate = context.sampleRate;
  console.log(sampleRate)

  const node = context.createScriptProcessor.call(
    context,
    bufferLen,
    numChannels,
    numChannels
  );

  node.onaudioprocess = (e: Event) => {
    const inputBuffer = new Float32Array(bufferLen);

    e.inputBuffer.copyFromChannel(inputBuffer, 0);
    const int16 = new Int16Array(inputBuffer.buffer);
    audioArray.push(int16);
  };

  watch(record, (beginRecording) => {
    if (beginRecording) {
      node.connect(context.destination);
    } else {
      node.disconnect(context.destination);

      const message = {
          text: '',
          audio: {
              sampleRate: sampleRate,
              channelCount: numChannels,
              audio: audioArray
          }
      }
      window.postMessage({
        myTypeField: 'send-message',
        message: message
      }, '*')

      audioArray = [];
    }
  })

  source.connect(node);

}