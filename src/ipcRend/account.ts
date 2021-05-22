
import { useIpc } from "@/modules/ipc";
import { Profile } from "@/types";

const { invoke } = useIpc();

interface LoginPayload {
    email: string;
    password: string;
}


export const invokeProfile = async (): Promise<Profile | Error> => (
    await invoke('user-profile', null)
);


export const invokeLogin = async (
    payload: LoginPayload
): Promise<Profile | Error> => (
    await invoke('user-login', JSON.stringify(payload))
);


export const invokeLogout = async (): Promise<void> => (
    await invoke("user-logout", null)
);
