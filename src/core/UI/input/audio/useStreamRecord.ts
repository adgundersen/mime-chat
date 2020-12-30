import { inject } from 'vue';
export default function useStreamRecord(): {
    initRecorder: (stream: MediaStream) => MediaRecorder;
} {
    let streamRecorder: MediaRecorder;
    const chunks: Blob[] = [];
    const emitter: any = inject("mitt");
    const options = {
        mimeType: "audio/webm; codecs=opus",
    }

    // console.log('ogg supported',MediaRecorder.isTypeSupported('audio/mpeg; '))
    const initRecorder = (stream: MediaStream) => {

        const audioTrack = stream.getAudioTracks()[0];
        const audioSettings = audioTrack.getSettings()

        streamRecorder = new MediaRecorder(stream, options);
        streamRecorder.ondataavailable = (e: any) => {
            if (e.data.size > 0) {
                chunks.push(e.data);
            } else {
                // ...
            }
            //chunks.push(e.data) 
        }
        streamRecorder.onstop = async (e: any) => {
            const audioBlob = new Blob(chunks, {
                type: options.mimeType
            });
            const arrayBuffer = await audioBlob.arrayBuffer()
            console.log(arrayBuffer)
            const message = {
                text: '',
                audio: {
                    sampleRate: audioSettings.sampleRate,
                    sampleSize: audioSettings.sampleSize,
                    channelCount: audioSettings.channelCount,
                    mimeType: options.mimeType,
                    arrayBuffer: arrayBuffer
                }
            }
            window.postMessage({
                myTypeField: 'send-message',
                message: message
            }, '*')

        }
        return streamRecorder
    }

    return {
        initRecorder,
    }
}
