export default function useStreamRecorder() {
    let streamRecorder: MediaRecorder;
    const chunks: Blob[] = [];
    const initRecorder = async () => {
           const stream = await  navigator.mediaDevices.getUserMedia({ audio: true });
           streamRecorder = new MediaRecorder(stream);
           streamRecorder.ondataavailable = (e: any) =>  { chunks.push(e.data) }
           streamRecorder.onstop = (e: any) => {
             const audioBlob = new Blob(chunks, {'type': 'audio/ogg; codecs=opus'} );
             // do something with blob
           }
          return {
            streamRecorder
          }
    }

    return {
      initRecorder
    }
}
