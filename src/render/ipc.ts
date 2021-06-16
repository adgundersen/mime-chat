
import useIpc from "@/render/composables/useIpcRend";

const { post, invoke } = useIpc();

/**
 *
 * Account and auth related endpoints
 *
 */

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

/**
 *
 * Audio endpoints
 *
 */

export const postAudioChunk = (chunk: ArrayBuffer): void => (
    post("audio-chunk", chunk)
);

export const invokeReturnAudio = async (): Promise<ArrayBuffer[] | Error> => (
    await invoke("get-audio", null)
);

/**
 *
 * Crimata Platform (session) endpoints
 *
 */

export const invokeSession = async (cid: string): Promise<Profile | Error> => (
    await invoke("messenger-init", cid)
);

export const postMessage = (payload: Message): void => (
    post('client-message', payload)
);
