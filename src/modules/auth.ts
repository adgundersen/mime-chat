import { reactive, watch, toRefs } from 'vue';
import { useIpc } from './ipc';

interface AuthState {
    access_token?: string | null;
    error?: Error;
}

const state = reactive<AuthState>({
    access_token: undefined,
    error: undefined,
});

const AUTH_KEY = 'crimata_token';

const token = window.localStorage.getItem(AUTH_KEY);

// authenticate on socket connect
window.ipcRenderer.on("fetch-token", async (event, payload: null) => {
    const { data, invoke  } = useIpc('auth-user');
    try {
        await invoke(token);
        state.access_token = data.value;
    }
    catch(e) {
        state.error = e;
        console.log('ERROR: failed authentication');
        window.localStorage.removeItem(AUTH_KEY);
    }
});

export const useAuth = () => {
    const setToken = (token: string, remember: boolean) => {
        if (remember) {
            // Save
            window.localStorage.setItem(AUTH_KEY, token);
        }

        state.access_token = token;
        state.error = undefined;
    }

    const logout = (): Promise<void> => {
        window.localStorage.removeItem(AUTH_KEY);
        return Promise.resolve(state.access_token = undefined);
    }

    return {
        setToken,
        logout,
        ...toRefs(state), // access_token, error
    }
}
