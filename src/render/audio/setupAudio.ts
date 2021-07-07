import AudioProcessor from "./audio.worklet.ts";
console.log('YAYAYAYYA', AudioProcessor)
//TODO: need to set export directory for audio worklet
// webpack!!!

 const constraints = {
      audio: {
        echoCancellation: true,
        autoGainControl: true,
        noiseSuppression: true,
        channelCount: 1
      },
      video: false
    }
async function getWebAudioMediaStream() {
  if (!window.navigator.mediaDevices) {
    throw new Error(
      "This browser does not support web audio or it is not enabled."
    );
  }

  try {
    const result = await window.navigator.mediaDevices.getUserMedia(constraints);

    return result;
  } catch (e) {
    switch (e.name) {
      case "NotAllowedError":
        throw new Error(
          "A recording device was found but has been disallowed for this application. Enable the device in the browser settings."
        );

      case "NotFoundError":
        throw new Error(
          "No recording device was found. Please attach a microphone and click Retry."
        );

      default:
        throw e;
    }
  }
}

export async function setupAudio() {
  // Get the browser audio. Awaits user "allowing" it for the current tab.
  const mediaStream = await getWebAudioMediaStream();

  const context = new window.AudioContext();
  const audioSource = context.createMediaStreamSource(mediaStream);

  let node;

    // Add our audio processor worklet to the context.

    try {
        await context.audioWorklet.addModule("audio.worklet.js");
    } catch (e) {
      throw new Error(
        `Failed to load audio analyzer worklet. Further info: ${e.message}`
      );
    }

    node = new AudioWorkletNode(context, 'audio-processor')

    // Connect the audio source (microphone output) to our analysis node.
    audioSource.connect(node);

    // Connect our analysis node to the output. Required even though we do not
    // output any audio. Allows further downstream audio processing or output to
    // occur.
    node.connect(context.destination);

  return { context, node };
}
