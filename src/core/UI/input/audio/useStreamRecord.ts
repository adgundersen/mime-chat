import {inject} from 'vue';
export default function useStreamRecord(): {
    initRecorder: (stream: MediaStream) => MediaRecorder;
} {
    let streamRecorder: MediaRecorder;
    const chunks: Blob[] = [];
    const emitter: any = inject("mitt");

    const initRecorder = (stream: MediaStream) => {
        streamRecorder = new MediaRecorder(stream);
        streamRecorder.ondataavailable = (e: any) => { chunks.push(e.data) }
        streamRecorder.onstop = (e: any) => {
            // send audio to BE
            const audioBlob = new Blob(chunks, { 'type': 'audio/ogg; codecs=opus' });
            // emitter.emit("newSelfMessage", audioBlob);
            const blobToBase64 = (blob: any) => {
               return new Promise((resolve) => {
                const reader = new FileReader();
                reader.readAsDataURL(blob);
                reader.onloadend = function () {
                  resolve(reader.result);
                };
            });
           };

            (async () => {
                const b64 = await blobToBase64(audioBlob);
                const jsonString = JSON.stringify({blob: b64});
                const message = {
                    text: '',
                    audio: b64
                }
                window.postMessage({
                  myTypeField: 'send-message',
                  message: message
                }, '*')
            })();
 

        }
        return streamRecorder
    }

    return {
        initRecorder,
    }
}
