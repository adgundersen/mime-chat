
import { useIpc } from "@/modules/ipc";

import { ClientMessage } from "@/types";

const { post } = useIpc();


export const postMount = (): void => (
    post("app-mounted", null)
);


export const postInitSession = (): void => (
    post("init-session", null)
);


export const postMessage = (payload: ClientMessage): void => (
    post('client-message', payload)
);


