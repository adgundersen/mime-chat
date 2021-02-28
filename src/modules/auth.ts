import { reactive, toRefs, ref } from 'vue';
import { useIpc } from './ipc';

interface AuthState {
    accessToken: string | null;
    error?: Error;
}

const state = reactive<AuthState>({
    accessToken: null,
    error: undefined,
});

const loading = ref(true);

const AUTH_KEY = 'crimata_token';

const token = window.localStorage.getItem(AUTH_KEY);
if (token) {
    state.accessToken = token;
    window.localStorage.setItem(AUTH_KEY, token);
}

const authToken = async () => {
   loading.value = true;
   const { invoke  } = useIpc();
    try {
        const res = await invoke('auth-session', token);
        window.localStorage.setItem(AUTH_KEY, res);
        state.accessToken = res;
    }
    catch(e) {
        state.error = e;
        console.log('ERROR: failed authentication');
        window.localStorage.removeItem(AUTH_KEY);
        state.accessToken = null;
    }
    loading.value = false;
}

// authenticate on auth event
window.ipcRenderer.on("auth", async (_event, _arg) => {
    await authToken();
});

export const useAuth = () => {

    const setToken = (token: string) => {
        window.localStorage.setItem(AUTH_KEY, token);
        state.accessToken = token;
        state.error = undefined;
    }

    const logout = (): Promise<null> => {
        window.localStorage.removeItem(AUTH_KEY);
        return Promise.resolve(state.accessToken = null);
    }

    return {
        setToken,
        logout,
        ...toRefs(state), // accessToken, error
        loading
    }
}
