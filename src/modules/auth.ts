import { reactive, toRefs } from 'vue';
import { useIpc } from './ipc';

interface AuthState {
    accessToken?: string | null;
    error?: Error;
}

const state = reactive<AuthState>({
    accessToken: undefined,
    error: undefined,
});

const AUTH_KEY = 'crimata_token';

const token = window.localStorage.getItem(AUTH_KEY);

const authToken = async () => {
   const { data, invoke  } = useIpc('auth-user');
    try {
        await invoke(token);
        state.accessToken = data.value;
    }
    catch(e) {
        state.error = e;
        console.log('ERROR: failed authentication');
        window.localStorage.removeItem(AUTH_KEY);
    }
}

// authenticate on socket connect
window.ipcRenderer.on("fetch-token", async (_event, _arg) => {
    authToken();
});

if (token) {
    authToken();
}

export const useAuth = () => {
    const setToken = (token: string, remember: boolean) => {
        if (remember) {
            // Save
            window.localStorage.setItem(AUTH_KEY, token);
        }

        state.accessToken = token;
        state.error = undefined;
    }

    const logout = (): Promise<void> => {
        window.localStorage.removeItem(AUTH_KEY);
        return Promise.resolve(state.accessToken = undefined);
    }

    return {
        setToken,
        logout,
        ...toRefs(state), // accessToken, error
    }
}
