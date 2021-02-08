export default async function useMediaStream(constraints: {
   audio: boolean;
   video?: boolean;
}): Promise<MediaStream> {
   try { 
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      return stream;
   } catch (e) {
      return e; 
   }
   // var audioTack = stream.getAudioTracks()[0]; 
   // console.log(audioTrack.getSettings()) 
}
