export default function useStreamRecord(): {
    initRecorder: (stream: MediaStream) => MediaRecorder;
} {
    let streamRecorder: MediaRecorder;
    const chunks: Blob[] = [];

    const initRecorder = (stream: MediaStream) => {
        streamRecorder = new MediaRecorder(stream);
        streamRecorder.ondataavailable = (e: any) => { chunks.push(e.data) }
        streamRecorder.onstop = (e: any) => {
            // send audio to BE
            const audioBlob = new Blob(chunks, { 'type': 'audio/ogg; codecs=opus' });
        }
        return streamRecorder
    }

    return {
        initRecorder,
    }
}
