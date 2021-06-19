
import useIpc from "@/render/composables/useIpcRend";

const { post, invoke } = useIpc();

/**
 *
 * Account and auth related endpoints
 *
 */


export const invokeLogin = async (
    payload: LoginPayload
): Promise<Profile | Error> => (
    await invoke('invoke-account-login', JSON.stringify(payload))
);

export const invokeLogout = async (): Promise<void> => (
    await invoke("invoke-account-logout", null)
);

/**
 *
 * Audio endpoints
 *
 */

export const postAudioChunk = (chunk: ArrayBuffer): void => (
    post("post-audio-collect", chunk)
);

export const invokeReturnAudio = async (): Promise<ArrayBuffer[] | Error> => (
    await invoke("invoke-audio-flush", null)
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
    post('post-session-send', payload)
);
