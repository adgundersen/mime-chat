export default async function useMediaStream() {
   const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
   return {
     stream
   }
}