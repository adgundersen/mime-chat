export default async function useMediaStream() {
   const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
   // var audioTrack = stream.getAudioTracks()[0]; 
   // console.log(audioTrack.getSettings()) 
   return stream;
}