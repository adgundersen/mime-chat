
import { useIpc } from "@/modules/ipc";


const { post, invoke } = useIpc();


export const postStartRecord = (): void => (
    post("start-recording", null)
);


export const invokeStopRecord = async (): Promise<string | Error> => (
    await invoke("stop-recording", null)
);
