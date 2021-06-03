
import { useIpc } from "@/modules/ipc";

import { ClientMessage } from "@/types";

const { post } = useIpc();


export const postMount = (): void => (
    post("app-mounted", null)
);


export const postInitSession = (cid: string): void => (
    post("init-session", cid)
);


export const postMessage = (payload: ClientMessage): void => (
    post('client-message', payload)
);


